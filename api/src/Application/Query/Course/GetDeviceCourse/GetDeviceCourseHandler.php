<?php

declare(strict_types=1);

namespace App\Application\Query\Course\GetDeviceCourse;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Course\DeviceCourseOutput;
use App\Application\Service\CourseDelivery;
use App\Domain\Course\Exception\CourseNotFoundException;

final readonly class GetDeviceCourseHandler implements QueryHandler
{
    public function __construct(
        private CourseDelivery $delivery,
    ) {
    }

    public function __invoke(GetDeviceCourseInput $input): DeviceCourseOutput
    {
        foreach ($this->delivery->coursesFor($input->deviceKey, $input->childId) as $delivered) {
            if ($delivered->course->id()->equals($input->courseId)) {
                return $delivered->output(withContent: true);
            }
        }

        throw CourseNotFoundException::withId($input->courseId);
    }
}
