<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\GetClassroomChildChapterStats;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Progress\ChapterStatOutput;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Progress\ChildEventRepository;
use App\Domain\Progress\PackStats;
use App\Domain\Progress\PlayPeriod;
use Symfony\Component\Clock\Clock;

/**
 * Comme les chiffres par chapitre du parent (GetChildChapterStats), dans les matières de la classe et jamais avant le
 * rattachement : la période commence au plus tôt au rattachement, et les jours d'avant elle ne sont comparés que
 * s'ils suivent tous le rattachement.
 */
final readonly class GetClassroomChildChapterStatsHandler implements QueryHandler
{
    public function __construct(
        private ClassroomRepository $classrooms,
        private ChildEventRepository $events,
    ) {
    }

    public function __invoke(GetClassroomChildChapterStatsInput $input): GetClassroomChildChapterStatsOutput
    {
        $classroom = $this->classrooms->getForTeacher($input->classroomId, $input->adultId);
        $member = $classroom->getMember($input->childId);
        $childId = $member->child()->id();
        $subjects = $classroom->subjects();
        $now = Clock::get()->now();

        $chapters = $this->events->statsByPack($childId, PlayPeriod::sinceJoining($input->days, $now, $member->joinedAt()), null, $subjects);
        $before = null;
        if (null !== $input->days) {
            $since = PlayPeriod::since($input->days, $now);
            $start = PlayPeriod::before($input->days, $since);
            if ($start >= $member->joinedAt()) {
                $before = $this->events->statsByPack($childId, $start, $since, $subjects);
            }
        }

        return new GetClassroomChildChapterStatsOutput(
            $input->days,
            array_values(array_map(static fn (PackStats $stats): ChapterStatOutput => ChapterStatOutput::of($stats, $before), $chapters)),
        );
    }
}
