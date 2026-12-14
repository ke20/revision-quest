<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms\JoinClassroom;

use App\Domain\Classroom\DisplayName;
use App\Domain\Classroom\JoinCode;
use App\Infrastructure\Http\ValueObject;

final readonly class JoinClassroomPayload
{
    public function __construct(
        #[ValueObject(JoinCode::class)]
        public string $joinCode,
        #[ValueObject(DisplayName::class)]
        public string $displayName,
    ) {
    }
}
