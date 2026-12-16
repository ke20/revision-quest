<?php

declare(strict_types=1);

namespace App\Application\Command\Account\DeleteInactiveAccount;

use App\Application\Bus\CommandInput;
use App\Domain\Account\AdultId;

/**
 * Supprime un compte sans connexion après ses avertissements (revérifié, le compte verrouillé).
 *
 * @implements CommandInput<DeleteInactiveAccountOutput>
 */
final readonly class DeleteInactiveAccountInput implements CommandInput
{
    public function __construct(
        public AdultId $adultId,
    ) {
    }
}
