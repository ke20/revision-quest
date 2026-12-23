<?php

declare(strict_types=1);

namespace App\Application\Query\Course\GetCourse;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Course\CourseOutput;
use App\Application\Service\CourseViewer;
use App\Domain\Course\CourseRepository;

final readonly class GetCourseHandler implements QueryHandler
{
    public function __construct(
        private CourseRepository $courses,
        private CourseViewer $viewer,
    ) {
    }

    public function __invoke(GetCourseInput $input): CourseOutput
    {
        $course = $this->courses->getVisibleTo($input->courseId, $input->adultId);

        return $this->viewer->view($input->adultId, [$course], withContent: true)[0];
    }
}
