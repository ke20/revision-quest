<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\ListClassroomPosts;

use App\Application\Bus\QueryHandler;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Device\DeviceRepository;

/**
 * Les postes préparés pour une classe, pour son enseignant (pour retirer un ordinateur changé de salle ou volé).
 */
final readonly class ListClassroomPostsHandler implements QueryHandler
{
    public function __construct(
        private ClassroomRepository $classrooms,
        private DeviceRepository $devices,
    ) {
    }

    public function __invoke(ListClassroomPostsInput $input): ClassroomPostsOutput
    {
        $classroom = $this->classrooms->getForTeacher($input->classroomId, $input->adultId);

        return new ClassroomPostsOutput(array_map(ClassroomPostOutput::of(...), $this->devices->findClassroomLinks($classroom->id())));
    }
}
