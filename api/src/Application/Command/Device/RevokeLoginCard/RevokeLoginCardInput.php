<?php

declare(strict_types=1);

namespace App\Application\Command\Device\RevokeLoginCard;

use App\Application\Bus\CommandInput;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;

/**
 * @implements CommandInput<RevokeLoginCardOutput>
 */
final readonly class RevokeLoginCardInput implements CommandInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
    ) {
    }
}
