<?php

declare(strict_types=1);

namespace App\Application\Command\Classroom\RemoveClassroomChild;

use App\Application\Bus\CommandHandler;
use App\Application\Bus\EventBus;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Classroom\Event\ChildRemovedFromClassroom;
use App\Domain\Device\DeviceRepository;

/**
 * L'enseignant retire un élève de sa classe (rattaché par erreur, code qui a circulé) : il perd tout accès à sa
 * progression ; ses parties ouvertes par la liste de la classe quittent ses postes ; les parents de l'enfant en
 * sont prévenus.
 */
final readonly class RemoveClassroomChildHandler implements CommandHandler
{
    public function __construct(
        private ClassroomRepository $classrooms,
        private DeviceRepository $devices,
        private EventBus $events,
    ) {
    }

    public function __invoke(RemoveClassroomChildInput $input): RemoveClassroomChildOutput
    {
        $classroom = $this->classrooms->lockForTeacher($input->classroomId, $input->adultId);
        $classroom->removeChild($input->childId);
        foreach ($this->devices->findLinkedThroughClassroom($classroom->id(), $input->childId) as $device) {
            $device->unlinkThroughClassroom($classroom->id(), $input->childId);
        }
        $this->events->publish(new ChildRemovedFromClassroom(
            $input->childId->value,
            $input->adultId->value,
            $classroom->name()->value,
            $classroom->teacher()->email()->hint(),
        ));

        return new RemoveClassroomChildOutput();
    }
}
