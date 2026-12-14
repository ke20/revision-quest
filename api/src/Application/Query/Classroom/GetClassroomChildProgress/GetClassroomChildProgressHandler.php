<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\GetClassroomChildProgress;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Classroom\ClassroomMemberOutput;
use App\Application\Query\Progress\GetChildProgress\GetChildProgressHandler;
use App\Application\Query\Progress\WorldRecordOutput;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Classroom\Subject;
use App\Domain\Progress\ChildEventRepository;
use App\Domain\Progress\WorldProgress;
use App\Domain\Progress\WorldProgressRepository;

/**
 * Un élève pour l'enseignant de sa classe : les mondes des matières de la classe (étoiles obtenues avant le
 * rattachement comprises) et le temps de jeu dans ces matières depuis le rattachement. Ni pseudo, ni sauvegarde.
 */
final readonly class GetClassroomChildProgressHandler implements QueryHandler
{
    public function __construct(
        private ClassroomRepository $classrooms,
        private WorldProgressRepository $worlds,
        private ChildEventRepository $events,
    ) {
    }

    public function __invoke(GetClassroomChildProgressInput $input): GetClassroomChildProgressOutput
    {
        $classroom = $this->classrooms->getForTeacher($input->classroomId, $input->adultId);
        $member = $classroom->getMember($input->childId);
        $childId = $member->child()->id();
        $subjects = $classroom->subjects();

        return new GetClassroomChildProgressOutput(
            $classroom->id()->value,
            ClassroomMemberOutput::of($member),
            null === $subjects ? null : array_map(static fn (Subject $subject): string => $subject->value, $subjects),
            array_map(WorldRecordOutput::of(...), array_values(array_filter(
                $this->worlds->findByChild($childId),
                static fn (WorldProgress $world): bool => $classroom->covers($world->pack()),
            ))),
            $this->events->playTimeByDay($childId, GetChildProgressHandler::PLAY_DAYS, $member->joinedAt(), $subjects),
        );
    }
}
