<?php

declare(strict_types=1);

namespace App\Application\Query\Family\ListChildInvitations;

use App\Application\Bus\QueryInput;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;

/**
 * @implements QueryInput<ChildInvitationsOutput>
 */
final readonly class ListChildInvitationsInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
    ) {
    }
}
