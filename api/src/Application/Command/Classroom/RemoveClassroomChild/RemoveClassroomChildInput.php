<?php

declare(strict_types=1);

namespace App\Application\Command\Classroom\RemoveClassroomChild;

use App\Application\Bus\CommandInput;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Family\ChildId;

/**
 * @implements CommandInput<RemoveClassroomChildOutput>
 */
final readonly class RemoveClassroomChildInput implements CommandInput
{
    public function __construct(
        public AdultId $adultId,
        public ClassroomId $classroomId,
        public ChildId $childId,
    ) {
    }
}
