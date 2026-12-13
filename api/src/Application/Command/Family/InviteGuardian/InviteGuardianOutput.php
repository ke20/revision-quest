<?php

declare(strict_types=1);

namespace App\Application\Command\Family\InviteGuardian;

use App\Application\Bus\Output;
use App\Domain\Family\InvitationId;

final readonly class InviteGuardianOutput implements Output
{
    public function __construct(
        public InvitationId $invitationId,
    ) {
    }
}
