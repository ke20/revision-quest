<?php

declare(strict_types=1);

namespace App\Application\EventHandler\Family;

use App\Application\Bus\EventHandler;
use App\Application\Port\ChildDeletionNotifier;
use App\Domain\Account\AdultId;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\DeletionRequest;
use App\Domain\Family\Event\ChildDeletionRequested;

/**
 * Prévient les autres parents de la demande de suppression, avec son échéance (sauf si elle est déjà tombée).
 */
final readonly class NotifyGuardiansOfDeletionRequestHandler implements EventHandler
{
    public function __construct(
        private ChildRepository $children,
        private ChildDeletionNotifier $notifier,
    ) {
    }

    public function __invoke(ChildDeletionRequested $event): void
    {
        $child = $this->children->find(ChildId::fromString($event->childId));
        $request = $child?->pendingDeletion();
        if (!$child instanceof Child || !$request instanceof DeletionRequest) {
            return;
        }
        foreach ($child->otherGuardians(AdultId::fromString($event->requestedBy)) as $adult) {
            $this->notifier->deletionRequested($adult->email(), $child->pseudo(), $request->deleteAt());
        }
    }
}
