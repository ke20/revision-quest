<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\GetClassroomChildChapterStats;

use App\Application\Bus\QueryInput;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Family\ChildId;

/**
 * Les chapitres d'un élève sur les $days derniers jours (null : depuis son rattachement), pour l'enseignant de sa
 * classe.
 *
 * @implements QueryInput<GetClassroomChildChapterStatsOutput>
 */
final readonly class GetClassroomChildChapterStatsInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
        public ClassroomId $classroomId,
        public ChildId $childId,
        public ?int $days = null,
    ) {
    }
}
