<?php

declare(strict_types=1);

namespace App\Application\Command\Account\DeleteAccount;

use App\Application\Bus\CommandHandler;
use App\Application\Service\AccountDeleter;
use App\Domain\Account\AdultRepository;

/**
 * Supprime le compte à la demande de l'adulte (AccountDeleter).
 */
final readonly class DeleteAccountHandler implements CommandHandler
{
    public function __construct(
        private AdultRepository $adults,
        private AccountDeleter $deleter,
    ) {
    }

    public function __invoke(DeleteAccountInput $input): DeleteAccountOutput
    {
        $children = $this->deleter->delete($this->adults->get($input->adultId));

        return new DeleteAccountOutput(deletedChildren: $children['deleted'], keptChildren: $children['kept']);
    }
}
