<?php

declare(strict_types=1);

namespace App\Infrastructure\Security;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Account\EndPersistentLogin\EndPersistentLoginInput;
use App\Application\Command\Account\RenewPersistentLogin\RenewPersistentLoginInput;
use App\Application\Command\Account\StartPersistentLogin\StartPersistentLoginInput;
use App\Application\Query\Account\FindPersistentLogin\FindPersistentLoginInput;
use App\Domain\Account\Exception\PersistentLoginNotFoundException;
use App\Domain\Shared\Email;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Lock\LockFactory;
use Symfony\Component\Lock\LockInterface;
use Symfony\Component\Security\Core\Authentication\RememberMe\PersistentToken;
use Symfony\Component\Security\Core\Authentication\RememberMe\PersistentTokenInterface;
use Symfony\Component\Security\Core\Authentication\RememberMe\TokenProviderInterface;
use Symfony\Component\Security\Core\Authentication\RememberMe\TokenVerifierInterface;
use Symfony\Component\Security\Core\Exception\TokenNotFoundException;
use Symfony\Contracts\Service\ResetInterface;

/**
 * Les jetons du cookie rq_remember (remember_me de Symfony, security.yaml) dans la table persistent_login, par les
 * bus. Le jeton rendu à Symfony est l'empreinte gardée : la vérification passe toujours par verifyToken(), qui
 * accepte aussi le jeton précédent PersistentLogin::PREVIOUS_TOKEN_GRACE secondes après un renouvellement.
 *
 * Une reconnexion par le cookie (lecture, vérification, renouvellement) garde le verrou de sa série jusqu'à la fin de
 * la requête : des requêtes parties en même temps avec le même jeton passent l'une après l'autre. La suivante lit le
 * jeton déjà renouvelé, présente l'ancien (accepté comme précédent), et Symfony ne renouvelle pas une seconde fois
 * (moins de 60 s) : le navigateur garde le seul nouveau jeton.
 */
final class PersistentLoginTokens implements TokenProviderInterface, TokenVerifierInterface, ResetInterface
{
    private ?LockInterface $lock = null;

    public function __construct(
        private readonly CommandBus $commandBus,
        private readonly QueryBus $queryBus,
        #[Autowire(service: 'app.lock.factory')]
        private readonly LockFactory $locks,
    ) {
    }

    public function loadTokenBySeries(string $series): PersistentTokenInterface
    {
        $this->lockSeries($series);
        try {
            $login = $this->queryBus->ask(new FindPersistentLoginInput($series));
        } catch (PersistentLoginNotFoundException) {
            throw new TokenNotFoundException('No persistent login for this series.');
        }

        return new PersistentToken($login->email, $series, $login->tokenHash, $login->lastUsedAt);
    }

    public function deleteTokenBySeries(string $series): void
    {
        $this->commandBus->dispatch(new EndPersistentLoginInput($series));
    }

    public function updateToken(string $series, #[\SensitiveParameter] string $tokenValue, \DateTimeInterface $lastUsed): void
    {
        try {
            $this->commandBus->dispatch(new RenewPersistentLoginInput($series, $tokenValue));
        } catch (PersistentLoginNotFoundException) {
            throw new TokenNotFoundException('No persistent login for this series.');
        }
    }

    public function createNewToken(PersistentTokenInterface $token): void
    {
        $this->commandBus->dispatch(new StartPersistentLoginInput(Email::fromString($token->getUserIdentifier()), $token->getSeries(), $token->getTokenValue()));
    }

    public function verifyToken(PersistentTokenInterface $token, #[\SensitiveParameter] string $tokenValue): bool
    {
        try {
            return $this->queryBus->ask(new FindPersistentLoginInput($token->getSeries(), $tokenValue))->tokenAccepted;
        } catch (PersistentLoginNotFoundException) {
            return false;
        }
    }

    /**
     * Fin de la requête : le verrou de la série est rendu.
     */
    public function reset(): void
    {
        $this->lock?->release();
        $this->lock = null;
    }

    /**
     * Rien à faire : RenewPersistentLogin (updateToken) garde l'empreinte du jeton précédent.
     */
    public function updateExistingToken(PersistentTokenInterface $token, #[\SensitiveParameter] string $tokenValue, \DateTimeInterface $lastUsed): void
    {
    }

    private function lockSeries(string $series): void
    {
        $this->reset();
        $this->lock = $this->locks->createLock('persistent-login-reauth:'.hash('sha256', $series));
        $this->lock->acquire(true);
    }
}
