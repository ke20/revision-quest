<?php

declare(strict_types=1);

namespace App\Application\Command\Classroom\RemoveClassroomPost;

use App\Application\Bus\CommandHandler;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Device\DeviceRepository;
use App\Domain\Device\Exception\DeviceNotFoundException;

/**
 * L'enseignant retire un poste de sa classe (ordinateur changé de salle, volé) : le poste ne montre plus la classe et
 * les parties de ses élèves en sont retirées ; il garde ses autres classes. Sans classe ni enfant, il est oublié.
 */
final readonly class RemoveClassroomPostHandler implements CommandHandler
{
    public function __construct(
        private ClassroomRepository $classrooms,
        private DeviceRepository $devices,
    ) {
    }

    public function __invoke(RemoveClassroomPostInput $input): RemoveClassroomPostOutput
    {
        $classroom = $this->classrooms->getForTeacher($input->classroomId, $input->adultId);
        $device = $this->devices->findCarrying($input->deviceId, $classroom->id()) ?? throw DeviceNotFoundException::withId($input->deviceId);
        $device->removeClassroom($classroom->id());
        if ($device->isEmpty()) {
            $this->devices->remove($device);
        }

        return new RemoveClassroomPostOutput();
    }
}
