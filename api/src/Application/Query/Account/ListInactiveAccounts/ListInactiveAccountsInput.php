<?php

declare(strict_types=1);

namespace App\Application\Query\Account\ListInactiveAccounts;

use App\Application\Bus\QueryInput;

/**
 * Les comptes sans connexion depuis longtemps : ceux à avertir, ceux à supprimer (Adult::inactivityStep()).
 *
 * @implements QueryInput<InactiveAccountsOutput>
 */
final readonly class ListInactiveAccountsInput implements QueryInput
{
}
