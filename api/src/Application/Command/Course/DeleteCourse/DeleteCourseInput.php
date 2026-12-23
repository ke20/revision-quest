<?php

declare(strict_types=1);

namespace App\Application\Command\Course\DeleteCourse;

use App\Application\Bus\CommandInput;
use App\Application\Bus\ExclusiveInput;
use App\Application\Command\Course\CourseLock;
use App\Domain\Account\AdultId;
use App\Domain\Course\CourseId;

/**
 * @implements CommandInput<DeleteCourseOutput>
 */
final readonly class DeleteCourseInput implements CommandInput, ExclusiveInput
{
    public function __construct(
        public AdultId $adultId,
        public CourseId $courseId,
    ) {
    }

    public function lockKey(): string
    {
        return CourseLock::key($this->courseId);
    }
}
