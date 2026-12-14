<?php

declare(strict_types=1);

namespace App\Application\Command\Classroom\LeaveClassroom;

use App\Application\Bus\CommandHandler;
use App\Application\Bus\EventBus;
use App\Domain\Account\AdultRepository;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Classroom\Event\ChildLeftClassroom;
use App\Domain\Device\DeviceRepository;
use App\Domain\Family\ChildRepository;

/**
 * Un parent retire l'enfant d'une classe : l'enseignant perd tout accès à sa progression ; les autres parents en sont
 * prévenus ; ses parties ouvertes par la liste de la classe quittent ses postes. L'enfant puis la classe sont
 * verrouillés, comme pour un rattachement.
 */
final readonly class LeaveClassroomHandler implements CommandHandler
{
    public function __construct(
        private AdultRepository $adults,
        private ChildRepository $children,
        private ClassroomRepository $classrooms,
        private DeviceRepository $devices,
        private EventBus $events,
    ) {
    }

    public function __invoke(LeaveClassroomInput $input): LeaveClassroomOutput
    {
        $child = $this->children->lockForGuardian($input->childId, $input->adultId);
        $classroom = $this->classrooms->lockForChild($input->classroomId, $child->id());
        $classroom->removeChild($child->id());
        foreach ($this->devices->findLinkedThroughClassroom($classroom->id(), $child->id()) as $device) {
            $device->unlinkThroughClassroom($classroom->id(), $child->id());
        }
        $this->events->publish(new ChildLeftClassroom(
            $child->id()->value,
            $input->adultId->value,
            $this->adults->get($input->adultId)->email()->hint(),
            $classroom->name()->value,
            $classroom->teacher()->email()->hint(),
        ));

        return new LeaveClassroomOutput();
    }
}
