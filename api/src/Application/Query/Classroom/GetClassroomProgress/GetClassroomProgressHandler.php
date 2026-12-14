<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\GetClassroomProgress;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Classroom\ClassroomMemberOutput;
use App\Application\Query\Classroom\ClassroomOutput;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Progress\ChildEventRepository;
use App\Domain\Progress\PlayPeriod;
use Symfony\Component\Clock\Clock;

/**
 * Élèves et chapitres d'une classe pour son enseignant, en lecture seule : les matières de la classe, et pour chaque
 * élève seulement ce qui suit son rattachement (la période ne remonte jamais avant).
 */
final readonly class GetClassroomProgressHandler implements QueryHandler
{
    /** Exercices les plus ratés montrés par chapitre. */
    public const int MISSED_PER_CHAPTER = 5;

    public function __construct(
        private ClassroomRepository $classrooms,
        private ChildEventRepository $events,
    ) {
    }

    public function __invoke(GetClassroomProgressInput $input): GetClassroomProgressOutput
    {
        $classroom = $this->classrooms->getForTeacher($input->classroomId, $input->adultId);
        $subjects = $classroom->subjects();
        $since = null === $input->days ? null : PlayPeriod::since($input->days, Clock::get()->now());
        $lastPlayed = $this->events->lastPlayedByClassroom($classroom->id(), $subjects);

        return new GetClassroomProgressOutput(
            ClassroomOutput::of($classroom),
            $input->days,
            array_map(
                static fn (ClassroomMemberOutput $member): ClassroomChildSummaryOutput => new ClassroomChildSummaryOutput($member, $lastPlayed[$member->childId] ?? null),
                ClassroomMemberOutput::byName($classroom->children()),
            ),
            array_map(ClassroomChapterStatOutput::of(...), $this->events->statsByClassroomChild($classroom->id(), $subjects, $since)),
            array_map(MissedExerciseOutput::of(...), $this->events->missedByClassroom($classroom->id(), $subjects, $since, self::MISSED_PER_CHAPTER)),
        );
    }
}
