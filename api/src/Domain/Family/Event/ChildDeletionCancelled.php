<?php

declare(strict_types=1);

namespace App\Domain\Family\Event;

use App\Domain\Shared\DomainEvent;

/**
 * La demande de suppression d'un enfant est tombée : un parent s'y est opposé, l'a annulée, ou son auteur ne suit plus
 * l'enfant. $cancelledBy n'est pas prévenu.
 */
final readonly class ChildDeletionCancelled implements DomainEvent
{
    public function __construct(
        public string $childId,
        public string $cancelledBy,
    ) {
    }
}
