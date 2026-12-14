<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\GetClassroom;

use App\Application\Bus\Output;
use App\Application\Query\Classroom\ClassroomMemberOutput;
use App\Application\Query\Classroom\ClassroomOutput;

final readonly class ClassroomDetailOutput implements Output
{
    /**
     * @param list<ClassroomMemberOutput> $children par nom
     */
    public function __construct(
        public ClassroomOutput $classroom,
        public array $children,
    ) {
    }
}
