<?php

declare(strict_types=1);

namespace App\Application\EventHandler\Family;

use App\Application\Bus\EventHandler;
use App\Application\Port\InvitationNotifier;
use App\Domain\Family\Event\GuardianInvited;
use App\Domain\Family\Invitation;
use App\Domain\Family\InvitationId;
use App\Domain\Family\InvitationRepository;

/**
 * Envoie l'invitation à l'adresse invitée (sauf si elle a été retirée entre-temps).
 */
final readonly class NotifyInvitedAdultHandler implements EventHandler
{
    public function __construct(
        private InvitationRepository $invitations,
        private InvitationNotifier $notifier,
    ) {
    }

    public function __invoke(GuardianInvited $event): void
    {
        $invitation = $this->invitations->find(InvitationId::fromString($event->invitationId));
        if (!$invitation instanceof Invitation || $invitation->isExpired()) {
            return;
        }
        $this->notifier->invited($invitation->email(), $invitation->child()->pseudo(), $invitation->invitedBy()->email()->hint(), $invitation->expiresAt());
    }
}
