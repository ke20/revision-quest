<?php

declare(strict_types=1);

namespace App\Domain\Family\Event;

use App\Domain\Shared\DomainEvent;

/**
 * Un parent a demandé la suppression d'un enfant qu'il suit avec d'autres parents : ils ont 14 jours pour s'y opposer.
 */
final readonly class ChildDeletionRequested implements DomainEvent
{
    public function __construct(
        public string $childId,
        public string $requestedBy,
    ) {
    }
}
