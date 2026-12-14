<?php

declare(strict_types=1);

namespace App\Domain\Classroom\Event;

use App\Domain\Shared\DomainEvent;

/**
 * Un parent a retiré l'enfant d'une classe : ses autres parents en sont prévenus.
 */
final readonly class ChildLeftClassroom implements DomainEvent
{
    public function __construct(
        public string $childId,
        public string $adultId,
        /** L'adresse masquée du parent qui a retiré l'enfant (Email::hint()). */
        public string $adultHint,
        public string $classroomName,
        public string $teacherHint,
    ) {
    }
}
