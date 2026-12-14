<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\ListClassrooms;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Classroom\ClassroomOutput;
use App\Domain\Classroom\ClassroomRepository;

final readonly class ListClassroomsHandler implements QueryHandler
{
    public function __construct(
        private ClassroomRepository $classrooms,
    ) {
    }

    public function __invoke(ListClassroomsInput $input): ClassroomsOutput
    {
        return new ClassroomsOutput(array_map(ClassroomOutput::of(...), $this->classrooms->findByTeacher($input->adultId)));
    }
}
