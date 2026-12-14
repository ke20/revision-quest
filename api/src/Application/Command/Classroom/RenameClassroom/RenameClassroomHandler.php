<?php

declare(strict_types=1);

namespace App\Application\Command\Classroom\RenameClassroom;

use App\Application\Bus\CommandHandler;
use App\Domain\Classroom\ClassroomRepository;

/**
 * L'enseignant renomme sa classe ; ses matières ne changent pas.
 */
final readonly class RenameClassroomHandler implements CommandHandler
{
    public function __construct(
        private ClassroomRepository $classrooms,
    ) {
    }

    public function __invoke(RenameClassroomInput $input): RenameClassroomOutput
    {
        $this->classrooms->getForTeacher($input->classroomId, $input->adultId)->rename($input->name);

        return new RenameClassroomOutput();
    }
}
