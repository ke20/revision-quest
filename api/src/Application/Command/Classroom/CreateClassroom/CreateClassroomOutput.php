<?php

declare(strict_types=1);

namespace App\Application\Command\Classroom\CreateClassroom;

use App\Application\Bus\Output;
use App\Domain\Classroom\ClassroomId;

final readonly class CreateClassroomOutput implements Output
{
    public function __construct(
        public ClassroomId $classroomId,
    ) {
    }
}
