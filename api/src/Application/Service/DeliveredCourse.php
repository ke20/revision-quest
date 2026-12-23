<?php

declare(strict_types=1);

namespace App\Application\Service;

use App\Application\Query\Course\DeviceCourseOutput;
use App\Domain\Classroom\Classroom;
use App\Domain\Course\Course;

/**
 * Un chapitre que reçoit un enfant, et la classe qui le donne (null : sa famille).
 */
final readonly class DeliveredCourse
{
    public function __construct(
        public Course $course,
        public ?Classroom $from,
    ) {
    }

    public function output(bool $withContent = false): DeviceCourseOutput
    {
        return new DeviceCourseOutput(
            $this->course->id()->value,
            $this->course->path(),
            $this->course->version(),
            $this->course->updatedAt(),
            $this->from?->name()->value,
            $withContent ? $this->course->content()->json : null,
        );
    }
}
