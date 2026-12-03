<?php

declare(strict_types=1);

namespace App\Application\Command\Family\CancelChildDeletion;

use App\Application\Bus\CommandInput;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;

/**
 * @implements CommandInput<CancelChildDeletionOutput>
 */
final readonly class CancelChildDeletionInput implements CommandInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
    ) {
    }
}
