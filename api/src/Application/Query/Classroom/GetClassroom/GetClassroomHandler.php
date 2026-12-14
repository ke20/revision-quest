<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\GetClassroom;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Classroom\ClassroomMemberOutput;
use App\Application\Query\Classroom\ClassroomOutput;
use App\Domain\Classroom\ClassroomRepository;

final readonly class GetClassroomHandler implements QueryHandler
{
    public function __construct(
        private ClassroomRepository $classrooms,
    ) {
    }

    public function __invoke(GetClassroomInput $input): ClassroomDetailOutput
    {
        $classroom = $this->classrooms->getForTeacher($input->classroomId, $input->adultId);

        return new ClassroomDetailOutput(ClassroomOutput::of($classroom), ClassroomMemberOutput::byName($classroom->children()));
    }
}
