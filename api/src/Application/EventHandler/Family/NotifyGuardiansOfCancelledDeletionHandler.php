<?php

declare(strict_types=1);

namespace App\Application\EventHandler\Family;

use App\Application\Bus\EventHandler;
use App\Application\Port\ChildDeletionNotifier;
use App\Domain\Account\AdultId;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\Event\ChildDeletionCancelled;

/**
 * Prévient les parents, sauf celui qui l'a fait tomber, que la demande de suppression est annulée.
 */
final readonly class NotifyGuardiansOfCancelledDeletionHandler implements EventHandler
{
    public function __construct(
        private ChildRepository $children,
        private ChildDeletionNotifier $notifier,
    ) {
    }

    public function __invoke(ChildDeletionCancelled $event): void
    {
        $child = $this->children->find(ChildId::fromString($event->childId));
        if (!$child instanceof Child) {
            return;
        }
        foreach ($child->otherGuardians(AdultId::fromString($event->cancelledBy)) as $adult) {
            $this->notifier->deletionCancelled($adult->email(), $child->pseudo());
        }
    }
}
