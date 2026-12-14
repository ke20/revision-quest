<?php

declare(strict_types=1);

namespace App\Domain\Classroom\Event;

use App\Domain\Shared\DomainEvent;

/**
 * L'enseignant a retiré l'enfant de sa classe : tous ses parents en sont prévenus (sauf l'enseignant s'il en est un).
 */
final readonly class ChildRemovedFromClassroom implements DomainEvent
{
    public function __construct(
        public string $childId,
        public string $teacherId,
        public string $classroomName,
        public string $teacherHint,
    ) {
    }
}
