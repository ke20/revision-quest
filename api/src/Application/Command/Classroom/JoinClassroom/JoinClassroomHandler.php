<?php

declare(strict_types=1);

namespace App\Application\Command\Classroom\JoinClassroom;

use App\Application\Bus\CommandHandler;
use App\Application\Bus\EventBus;
use App\Domain\Account\AdultRepository;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomChild;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Classroom\Event\ChildJoinedClassroom;
use App\Domain\Classroom\Exception\AlreadyInClassroomException;
use App\Domain\Classroom\Exception\ChildInTooManyClassroomsException;
use App\Domain\Classroom\Exception\ClassroomNotFoundException;
use App\Domain\Classroom\Subject;
use App\Domain\Family\ChildRepository;

/**
 * Un parent rattache l'enfant à une classe avec son code, tout de suite, sans accord de l'enseignant : l'enseignant
 * voit sa progression dans les matières de la classe à partir de maintenant. Les autres parents en sont prévenus.
 * L'enfant puis la classe sont verrouillés (toujours dans cet ordre) : plafonds et nom unique tiennent face à deux
 * rattachements en même temps.
 */
final readonly class JoinClassroomHandler implements CommandHandler
{
    public function __construct(
        private AdultRepository $adults,
        private ChildRepository $children,
        private ClassroomRepository $classrooms,
        private EventBus $events,
    ) {
    }

    public function __invoke(JoinClassroomInput $input): JoinClassroomOutput
    {
        $child = $this->children->lockForGuardian($input->childId, $input->adultId);
        $classroom = $this->classrooms->lockByJoinCode($input->joinCode) ?? throw ClassroomNotFoundException::withCode();
        if ($classroom->member($child->id()) instanceof ClassroomChild) {
            throw AlreadyInClassroomException::of($classroom->id(), $child->id());
        }
        if ($this->classrooms->countMemberships($child->id()) >= Classroom::MAX_PER_CHILD) {
            throw ChildInTooManyClassroomsException::of($child->id());
        }
        $classroom->addChild($child, $input->displayName);
        $subjects = $classroom->subjects();
        $this->events->publish(new ChildJoinedClassroom(
            $child->id()->value,
            $input->adultId->value,
            $this->adults->get($input->adultId)->email()->hint(),
            $classroom->name()->value,
            $classroom->teacher()->email()->hint(),
            null === $subjects ? null : array_map(static fn (Subject $subject): string => $subject->value, $subjects),
        ));

        return new JoinClassroomOutput($classroom->id());
    }
}
