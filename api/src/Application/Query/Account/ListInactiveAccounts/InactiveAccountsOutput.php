<?php

declare(strict_types=1);

namespace App\Application\Query\Account\ListInactiveAccounts;

use App\Application\Bus\Output;

final readonly class InactiveAccountsOutput implements Output
{
    /**
     * @param list<string> $toWarn ids des comptes à qui un e-mail d'avertissement est dû
     * @param list<string> $toDelete ids des comptes à supprimer
     */
    public function __construct(
        public array $toWarn,
        public array $toDelete,
    ) {
    }
}
