<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms\RenameClassroom;

use App\Domain\Classroom\ClassroomName;
use App\Infrastructure\Http\ValueObject;

final readonly class RenameClassroomPayload
{
    public function __construct(
        #[ValueObject(ClassroomName::class)]
        public string $name,
    ) {
    }
}
