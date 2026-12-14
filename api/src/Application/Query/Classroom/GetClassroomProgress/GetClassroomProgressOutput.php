<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\GetClassroomProgress;

use App\Application\Bus\Output;
use App\Application\Query\Classroom\ClassroomOutput;

final readonly class GetClassroomProgressOutput implements Output
{
    /**
     * @param list<ClassroomChildSummaryOutput> $children par nom
     * @param list<ClassroomChapterStatOutput> $chapters par élève et par chapitre joué ou raté pendant la période
     * @param list<MissedExerciseOutput> $missedExercises par chapitre, du plus raté au moins raté
     */
    public function __construct(
        public ClassroomOutput $classroom,
        public ?int $days,
        public array $children,
        public array $chapters,
        public array $missedExercises,
    ) {
    }
}
