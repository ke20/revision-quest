<?php

declare(strict_types=1);

namespace App\Application\Command\Course\SetCourseRecipients;

use App\Application\Bus\CommandInput;
use App\Application\Bus\ExclusiveInput;
use App\Application\Command\Course\CourseLock;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Course\CourseId;
use App\Domain\Family\ChildId;

/**
 * @implements CommandInput<SetCourseRecipientsOutput>
 */
final readonly class SetCourseRecipientsInput implements CommandInput, ExclusiveInput
{
    /**
     * @param list<ChildId> $childIds
     * @param list<ClassroomId> $classroomIds
     */
    public function __construct(
        public AdultId $adultId,
        public CourseId $courseId,
        public array $childIds,
        public array $classroomIds,
    ) {
    }

    public function lockKey(): string
    {
        return CourseLock::key($this->courseId);
    }
}
