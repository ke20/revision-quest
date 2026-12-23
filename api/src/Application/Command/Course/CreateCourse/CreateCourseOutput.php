<?php

declare(strict_types=1);

namespace App\Application\Command\Course\CreateCourse;

use App\Application\Bus\Output;
use App\Domain\Course\CourseId;

final readonly class CreateCourseOutput implements Output
{
    public function __construct(
        public CourseId $courseId,
    ) {
    }
}
