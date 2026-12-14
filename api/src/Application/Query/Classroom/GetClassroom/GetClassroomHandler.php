<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\GetClassroom;

use App\Application\Bus\QueryHandler;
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
        $children = array_map(ClassroomMemberOutput::of(...), $classroom->children());
        $collator = new \Collator('fr_FR');
        usort($children, static fn (ClassroomMemberOutput $a, ClassroomMemberOutput $b): int => (int) $collator->compare($a->displayName, $b->displayName));

        return new ClassroomDetailOutput(ClassroomOutput::of($classroom), $children);
    }
}
