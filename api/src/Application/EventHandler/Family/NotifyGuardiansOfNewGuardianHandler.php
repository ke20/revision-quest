<?php

declare(strict_types=1);

namespace App\Application\EventHandler\Family;

use App\Application\Bus\EventHandler;
use App\Application\Port\InvitationNotifier;
use App\Domain\Account\Adult;
use App\Domain\Account\AdultId;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\Event\GuardianJoined;

/**
 * Prévient les autres parents qu'un adulte suit maintenant l'enfant (un parent qui n'a pas invité l'apprend aussi).
 */
final readonly class NotifyGuardiansOfNewGuardianHandler implements EventHandler
{
    public function __construct(
        private ChildRepository $children,
        private InvitationNotifier $notifier,
    ) {
    }

    public function __invoke(GuardianJoined $event): void
    {
        $child = $this->children->find(ChildId::fromString($event->childId));
        if (!$child instanceof Child) {
            return;
        }
        $adultId = AdultId::fromString($event->adultId);
        $joined = null;
        foreach ($child->guardians() as $guardian) {
            if ($guardian->adult()->id()->equals($adultId)) {
                $joined = $guardian->adult();
            }
        }
        if (!$joined instanceof Adult) {
            return;
        }
        foreach ($child->otherGuardians($adultId) as $adult) {
            $this->notifier->guardianJoined($adult->email(), $child->pseudo(), $joined->email()->hint());
        }
    }
}
