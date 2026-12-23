<?php

declare(strict_types=1);

namespace App\Application\Command\Course\CreateCourse;

use App\Application\Bus\AdultLock;
use App\Application\Bus\CommandInput;
use App\Application\Bus\ExclusiveInput;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Classroom\Subject;
use App\Domain\Course\CourseContent;
use App\Domain\Family\ChildId;
use App\Domain\Family\Level;

/**
 * @implements CommandInput<CreateCourseOutput>
 */
final readonly class CreateCourseInput implements CommandInput, ExclusiveInput
{
    /**
     * @param list<ChildId> $childIds
     * @param list<ClassroomId> $classroomIds
     */
    public function __construct(
        public AdultId $adultId,
        public Level $level,
        public Subject $subject,
        public CourseContent $content,
        public array $childIds,
        public array $classroomIds,
    ) {
    }

    public function lockKey(): string
    {
        return AdultLock::key($this->adultId);
    }
}
