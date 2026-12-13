<?php

declare(strict_types=1);

namespace App\Domain\Family\Event;

use App\Domain\Shared\DomainEvent;

/**
 * Un enfant a été supprimé à l'échéance de la demande. Il n'existe plus : l'événement porte son pseudo et les parents
 * à prévenir (les autres que l'auteur de la demande).
 */
final readonly class ChildDeleted implements DomainEvent
{
    /**
     * @param list<string> $guardians ids des adultes à prévenir
     */
    public function __construct(
        public string $pseudo,
        public array $guardians,
    ) {
    }
}
