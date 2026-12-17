<?php

declare(strict_types=1);

namespace App\Application\Command\Account\RenewPersistentLogin;

use App\Application\Bus\CommandHandler;
use App\Application\Port\SecretHasher;
use App\Domain\Account\Exception\PersistentLoginNotFoundException;
use App\Domain\Account\PersistentLoginRepository;

/**
 * Reconnexion par le cookie rq_remember : nouveau jeton, et une visite de plus pour l'adulte (comptes inactifs).
 */
final readonly class RenewPersistentLoginHandler implements CommandHandler
{
    public function __construct(
        private PersistentLoginRepository $logins,
        private SecretHasher $hasher,
    ) {
    }

    public function __invoke(RenewPersistentLoginInput $input): RenewPersistentLoginOutput
    {
        $login = $this->logins->findBySeriesHash($this->hasher->hash($input->series)) ?? throw PersistentLoginNotFoundException::create();
        $login->renew($this->hasher->hash($input->token));
        $login->adult()->returnVisit();

        return new RenewPersistentLoginOutput();
    }
}
