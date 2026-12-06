<?php

declare(strict_types=1);

namespace App\Application\Command\Family\SetChildPin;

use App\Application\Bus\CommandInput;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;

/**
 * @implements CommandInput<SetChildPinOutput>
 */
final readonly class SetChildPinInput implements CommandInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
        public string $pin,
    ) {
    }
}
