<?php

declare(strict_types=1);

namespace App\Application\Command\Classroom\LeaveClassroom;

use App\Application\Bus\CommandInput;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Family\ChildId;

/**
 * @implements CommandInput<LeaveClassroomOutput>
 */
final readonly class LeaveClassroomInput implements CommandInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
        public ClassroomId $classroomId,
    ) {
    }
}
