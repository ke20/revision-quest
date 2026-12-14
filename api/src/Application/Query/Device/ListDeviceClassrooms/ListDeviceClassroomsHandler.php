<?php

declare(strict_types=1);

namespace App\Application\Query\Device\ListDeviceClassrooms;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Classroom\ClassroomMemberOutput;
use App\Application\Service\DeviceLocator;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomRepository;

/**
 * Les classes que porte le poste de cette clé, avec leurs élèves : l'écran « Qui joue ? » d'un poste de classe (vide
 * hors d'un poste de classe).
 */
final readonly class ListDeviceClassroomsHandler implements QueryHandler
{
    public function __construct(
        private DeviceLocator $locator,
        private ClassroomRepository $classrooms,
    ) {
    }

    public function __invoke(ListDeviceClassroomsInput $input): DeviceClassroomsOutput
    {
        $device = $this->locator->get($input->deviceKey);
        $classrooms = array_map(
            static fn (Classroom $classroom): DeviceClassroomOutput => new DeviceClassroomOutput($classroom->id()->value, $classroom->name()->value, ClassroomMemberOutput::byName($classroom->children())),
            $this->classrooms->findCarriedBy($device->id()),
        );
        $collator = new \Collator('fr_FR');
        usort($classrooms, static fn (DeviceClassroomOutput $a, DeviceClassroomOutput $b): int => (int) $collator->compare($a->name, $b->name) ?: strcmp($a->id, $b->id));

        return new DeviceClassroomsOutput($classrooms);
    }
}
