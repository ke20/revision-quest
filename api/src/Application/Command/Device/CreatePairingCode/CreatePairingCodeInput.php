<?php

declare(strict_types=1);

namespace App\Application\Command\Device\CreatePairingCode;

use App\Application\Bus\CommandInput;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;

/**
 * @implements CommandInput<CreatePairingCodeOutput>
 */
final readonly class CreatePairingCodeInput implements CommandInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
    ) {
    }
}
