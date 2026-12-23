<?php

declare(strict_types=1);

namespace App\Application\Query\Course;

use App\Application\Bus\Output;

final readonly class CoursesOutput implements Output
{
    /**
     * @param list<CourseOutput> $courses du plus récemment modifié au plus ancien
     */
    public function __construct(
        public array $courses,
    ) {
    }
}
