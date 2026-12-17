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
use Symfony\Component\Security\Core\Authentication\RememberMe\PersistentToken;
use Symfony\Component\Security\Core\Authentication\RememberMe\PersistentTokenInterface;
use Symfony\Component\Security\Core\Authentication\RememberMe\TokenProviderInterface;
use Symfony\Component\Security\Core\Authentication\RememberMe\TokenVerifierInterface;
use Symfony\Component\Security\Core\Exception\TokenNotFoundException;

/**
 * Les jetons du cookie rq_remember (remember_me de Symfony, security.yaml) dans la table persistent_login, par les
 * bus. Le jeton rendu à Symfony est l'empreinte gardée : la vérification passe toujours par verifyToken(), qui
 * accepte aussi le jeton précédent PersistentLogin::PREVIOUS_TOKEN_GRACE secondes après un renouvellement.
 */
final readonly class PersistentLoginTokens implements TokenProviderInterface, TokenVerifierInterface
{
    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
    ) {
    }

    public function loadTokenBySeries(string $series): PersistentTokenInterface
    {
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
     * Rien à faire : RenewPersistentLogin (updateToken) garde l'empreinte du jeton précédent.
     */
    public function updateExistingToken(PersistentTokenInterface $token, #[\SensitiveParameter] string $tokenValue, \DateTimeInterface $lastUsed): void
    {
    }
}
