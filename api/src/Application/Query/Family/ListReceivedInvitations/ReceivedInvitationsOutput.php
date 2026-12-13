<?php

declare(strict_types=1);

namespace App\Application\Query\Family\ListReceivedInvitations;

use App\Application\Bus\Output;

final readonly class ReceivedInvitationsOutput implements Output
{
    /**
     * @param list<ReceivedInvitationOutput> $invitations de la plus ancienne à la plus récente
     */
    public function __construct(
        public array $invitations,
    ) {
    }
}
