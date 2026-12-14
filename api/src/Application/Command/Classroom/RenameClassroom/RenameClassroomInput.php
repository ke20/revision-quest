<?php

declare(strict_types=1);

namespace App\Application\Command\Classroom\RenameClassroom;

use App\Application\Bus\CommandInput;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Classroom\ClassroomName;

/**
 * @implements CommandInput<RenameClassroomOutput>
 */
final readonly class RenameClassroomInput implements CommandInput
{
    public function __construct(
        public AdultId $adultId,
        public ClassroomId $classroomId,
        public ClassroomName $name,
    ) {
    }
}
