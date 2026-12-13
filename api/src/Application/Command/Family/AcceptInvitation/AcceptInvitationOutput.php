<?php

declare(strict_types=1);

namespace App\Application\Command\Family\AcceptInvitation;

use App\Application\Bus\Output;
use App\Domain\Family\ChildId;

final readonly class AcceptInvitationOutput implements Output
{
    public function __construct(
        public ChildId $childId,
    ) {
    }
}
