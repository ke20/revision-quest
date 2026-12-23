<?php

declare(strict_types=1);

namespace App\Application\Command\Course\UpdateCourse;

use App\Application\Bus\CommandInput;
use App\Application\Bus\ExclusiveInput;
use App\Application\Command\Course\CourseLock;
use App\Domain\Account\AdultId;
use App\Domain\Course\CourseContent;
use App\Domain\Course\CourseId;

/**
 * @implements CommandInput<UpdateCourseOutput>
 */
final readonly class UpdateCourseInput implements CommandInput, ExclusiveInput
{
    public function __construct(
        public AdultId $adultId,
        public CourseId $courseId,
        public int $baseVersion,
        public CourseContent $content,
    ) {
    }

    public function lockKey(): string
    {
        return CourseLock::key($this->courseId);
    }
}
