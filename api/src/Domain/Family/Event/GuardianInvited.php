<?php

declare(strict_types=1);

namespace App\Domain\Family\Event;

use App\Domain\Shared\DomainEvent;

/**
 * Un parent a invité une adresse à suivre un enfant (ou renouvelé l'invitation).
 */
final readonly class GuardianInvited implements DomainEvent
{
    public function __construct(
        public string $invitationId,
    ) {
    }
}
