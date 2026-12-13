<?php

declare(strict_types=1);

namespace App\Application\Query\Family\ListReceivedInvitations;

use App\Application\Bus\QueryInput;
use App\Domain\Account\AdultId;

/**
 * @implements QueryInput<ReceivedInvitationsOutput>
 */
final readonly class ListReceivedInvitationsInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
    ) {
    }
}
