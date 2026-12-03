<?php

declare(strict_types=1);

namespace App\Application\Command\Family\LeaveChild;

use App\Application\Bus\CommandInput;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;

/**
 * @implements CommandInput<LeaveChildOutput>
 */
final readonly class LeaveChildInput implements CommandInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
    ) {
    }
}
