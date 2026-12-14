<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\PreviewClassroom;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Classroom\ClassroomOutput;
use App\Domain\Account\AdultRepository;
use App\Domain\Account\Role;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Classroom\Exception\ClassroomNotFoundException;

/**
 * La classe de ce code : son nom, ses matières et l'adresse masquée de l'enseignant, pour que le parent sache à qui il
 * montre la progression de son enfant.
 */
final readonly class PreviewClassroomHandler implements QueryHandler
{
    public function __construct(
        private AdultRepository $adults,
        private ClassroomRepository $classrooms,
    ) {
    }

    public function __invoke(PreviewClassroomInput $input): ClassroomPreviewOutput
    {
        // seul un compte parent rattache un enfant : un enseignant n'a pas à parcourir les classes des autres
        $this->adults->get($input->adultId)->requireRole(Role::Parent);
        $classroom = $this->classrooms->findByJoinCode($input->joinCode);
        if (!$classroom instanceof Classroom) {
            throw ClassroomNotFoundException::withCode();
        }

        return new ClassroomPreviewOutput(
            $classroom->name()->value,
            ClassroomOutput::subjects($classroom),
            $classroom->teacher()->email()->hint(),
            $classroom->isFull(),
        );
    }
}
