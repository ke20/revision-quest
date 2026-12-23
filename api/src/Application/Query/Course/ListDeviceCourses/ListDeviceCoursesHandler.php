<?php

declare(strict_types=1);

namespace App\Application\Query\Course\ListDeviceCourses;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Course\DeviceCourseOutput;
use App\Application\Query\Course\DeviceCoursesOutput;
use App\Application\Service\CourseDelivery;
use App\Application\Service\DeliveredCourse;

final readonly class ListDeviceCoursesHandler implements QueryHandler
{
    public function __construct(
        private CourseDelivery $delivery,
    ) {
    }

    public function __invoke(ListDeviceCoursesInput $input): DeviceCoursesOutput
    {
        return new DeviceCoursesOutput(array_map(
            static fn (DeliveredCourse $delivered): DeviceCourseOutput => $delivered->output(),
            $this->delivery->coursesFor($input->deviceKey, $input->childId),
        ));
    }
}
