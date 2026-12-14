<?php

declare(strict_types=1);

namespace App\Domain\Classroom\Event;

use App\Domain\Shared\DomainEvent;

/**
 * Un parent a rattaché l'enfant à une classe : ses autres parents en sont prévenus.
 */
final readonly class ChildJoinedClassroom implements DomainEvent
{
    /**
     * @param list<string>|null $subjects les matières de la classe (valeurs de Subject), null pour toutes
     */
    public function __construct(
        public string $childId,
        public string $adultId,
        /** L'adresse masquée du parent qui a rattaché l'enfant (Email::hint()). */
        public string $adultHint,
        public string $classroomName,
        public string $teacherHint,
        public ?array $subjects,
    ) {
    }
}
