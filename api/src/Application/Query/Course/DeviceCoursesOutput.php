<?php

declare(strict_types=1);

namespace App\Application\Query\Course;

use App\Application\Bus\Output;

final readonly class DeviceCoursesOutput implements Output
{
    /**
     * @param list<DeviceCourseOutput> $courses du plus récemment modifié au plus ancien
     */
    public function __construct(
        public array $courses,
    ) {
    }
}
