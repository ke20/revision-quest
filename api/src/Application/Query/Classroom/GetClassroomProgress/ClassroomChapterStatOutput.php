<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\GetClassroomProgress;

use App\Application\Bus\Output;
use App\Domain\Progress\ChildPackStats;

/**
 * Un chapitre pour un élève de la classe, sur la période.
 */
final readonly class ClassroomChapterStatOutput implements Output
{
    public function __construct(
        public string $childId,
        public string $pack,
        public int $mistakes,
        public int $repeatedExercises,
        public int $answered,
        public int $correct,
        public int $seconds,
    ) {
    }

    public static function of(ChildPackStats $row): self
    {
        $stats = $row->stats;

        return new self($row->childId->value, $stats->pack, $stats->mistakes, $stats->repeatedExercises, $stats->answered, $stats->correct, $stats->seconds);
    }
}
