<?php

declare(strict_types=1);

namespace App\Application\Command\Account\WarnInactiveAccount;

use App\Application\Bus\CommandInput;
use App\Domain\Account\AdultId;

/**
 * Envoie l'e-mail d'avertissement dû à un compte sans connexion (revérifié, le compte verrouillé).
 *
 * @implements CommandInput<WarnInactiveAccountOutput>
 */
final readonly class WarnInactiveAccountInput implements CommandInput
{
    public function __construct(
        public AdultId $adultId,
    ) {
    }
}
