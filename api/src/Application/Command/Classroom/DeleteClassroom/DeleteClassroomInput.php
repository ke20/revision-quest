<?php

declare(strict_types=1);

namespace App\Application\Command\Classroom\DeleteClassroom;

use App\Application\Bus\CommandInput;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\ClassroomId;

/**
 * @implements CommandInput<DeleteClassroomOutput>
 */
final readonly class DeleteClassroomInput implements CommandInput
{
    public function __construct(
        public AdultId $adultId,
        public ClassroomId $classroomId,
    ) {
    }
}
