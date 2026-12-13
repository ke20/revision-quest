<?php

declare(strict_types=1);

namespace App\Application\Query\Family\ListChildInvitations;

use App\Application\Bus\Output;

final readonly class ChildInvitationsOutput implements Output
{
    /**
     * @param list<InvitationOutput> $invitations de la plus ancienne à la plus récente
     */
    public function __construct(
        public array $invitations,
    ) {
    }
}
