<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\GetClassroomProgress;

use App\Application\Bus\Output;
use App\Domain\Progress\MissedExercise;

/**
 * Un exercice raté par des élèves de la classe pendant la période.
 */
final readonly class MissedExerciseOutput implements Output
{
    public function __construct(
        public string $pack,
        public string $exercise,
        public int $children,
        public int $mistakes,
    ) {
    }

    public static function of(MissedExercise $missed): self
    {
        return new self($missed->pack, $missed->exercise, $missed->children, $missed->mistakes);
    }
}
