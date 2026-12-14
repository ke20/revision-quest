<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\GetClassroomChildMistakes;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Progress\EventOutput;
use App\Application\Query\Progress\GetChildProgress\GetChildProgressHandler;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Progress\ChildEventRepository;
use App\Domain\Progress\PlayPeriod;
use Symfony\Component\Clock\Clock;

/**
 * Comme les erreurs d'un chapitre pour le parent (GetChildMistakes), depuis le rattachement seulement ; un chapitre
 * hors des matières de la classe ne rend rien.
 */
final readonly class GetClassroomChildMistakesHandler implements QueryHandler
{
    public function __construct(
        private ClassroomRepository $classrooms,
        private ChildEventRepository $events,
    ) {
    }

    public function __invoke(GetClassroomChildMistakesInput $input): GetClassroomChildMistakesOutput
    {
        $classroom = $this->classrooms->getForTeacher($input->classroomId, $input->adultId);
        $member = $classroom->getMember($input->childId);
        if (!$classroom->covers($input->pack)) {
            return new GetClassroomChildMistakesOutput([]);
        }
        $since = PlayPeriod::sinceJoining($input->days, Clock::get()->now(), $member->joinedAt());

        return new GetClassroomChildMistakesOutput(array_map(
            EventOutput::of(...),
            $this->events->findMistakes($member->child()->id(), $input->before, GetChildProgressHandler::MISTAKES, $input->pack, $since),
        ));
    }
}
