<?php

declare(strict_types=1);

namespace App\Domain\Classroom\Event;

use App\Domain\Shared\DomainEvent;

/**
 * L'enseignant a choisi un nouveau code avec un élève de sa classe (code oublié, élève bloqué) : c'est le code de
 * l'enfant, le même à la maison ; ses parents en sont prévenus.
 */
final readonly class PupilPinChanged implements DomainEvent
{
    public function __construct(
        public string $childId,
        public string $teacherId,
        public string $classroomName,
        public string $teacherHint,
    ) {
    }
}
