<?php

declare(strict_types=1);

namespace App\Application\Command\Account\StartPersistentLogin;

use App\Application\Bus\CommandHandler;
use App\Application\Port\SecretHasher;
use App\Domain\Account\AdultRepository;
use App\Domain\Account\PersistentLogin;
use App\Domain\Account\PersistentLoginRepository;

/**
 * Le lien de connexion vient d'être utilisé avec « Rester connecté 30 jours » : le compte existe (RecordLogin passe
 * avant). Série et jeton sont gardés en empreintes.
 */
final readonly class StartPersistentLoginHandler implements CommandHandler
{
    public function __construct(
        private AdultRepository $adults,
        private PersistentLoginRepository $logins,
        private SecretHasher $hasher,
    ) {
    }

    public function __invoke(StartPersistentLoginInput $input): StartPersistentLoginOutput
    {
        $adult = $this->adults->findByEmail($input->email) ?? throw new \LogicException('The account is created before the persistent login.');
        $this->logins->add(PersistentLogin::start($adult, $this->hasher->hash($input->series), $this->hasher->hash($input->token)));

        return new StartPersistentLoginOutput();
    }
}
