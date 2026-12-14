<?php

declare(strict_types=1);

namespace App\Domain\Classroom\Event;

use App\Domain\Shared\DomainEvent;

/**
 * Un élève est bloqué sur les postes de sa classe après des codes faux de suite : ses parents en sont prévenus (un
 * nouveau code le débloque).
 */
final readonly class PupilBlocked implements DomainEvent
{
    public function __construct(
        public string $childId,
        public string $classroomName,
        public string $teacherHint,
    ) {
    }
}
