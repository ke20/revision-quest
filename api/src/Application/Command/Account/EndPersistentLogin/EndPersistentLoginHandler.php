<?php

declare(strict_types=1);

namespace App\Application\Command\Account\EndPersistentLogin;

use App\Application\Bus\CommandHandler;
use App\Application\Port\SecretHasher;
use App\Domain\Account\PersistentLogin;
use App\Domain\Account\PersistentLoginRepository;

/**
 * Déconnexion de cet appareil, ou cookie refusé (jeton volé, expiré) : la connexion gardée disparaît, si elle existe
 * encore.
 */
final readonly class EndPersistentLoginHandler implements CommandHandler
{
    public function __construct(
        private PersistentLoginRepository $logins,
        private SecretHasher $hasher,
    ) {
    }

    public function __invoke(EndPersistentLoginInput $input): EndPersistentLoginOutput
    {
        $login = $this->logins->findBySeriesHash($this->hasher->hash($input->series));
        if ($login instanceof PersistentLogin) {
            $this->logins->remove($login);
        }

        return new EndPersistentLoginOutput();
    }
}
