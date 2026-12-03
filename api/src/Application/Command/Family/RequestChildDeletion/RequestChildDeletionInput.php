<?php

declare(strict_types=1);

namespace App\Application\Command\Family\RequestChildDeletion;

use App\Application\Bus\CommandInput;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;

/**
 * @implements CommandInput<RequestChildDeletionOutput>
 */
final readonly class RequestChildDeletionInput implements CommandInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
    ) {
    }
}
