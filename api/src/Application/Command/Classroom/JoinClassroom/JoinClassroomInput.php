<?php

declare(strict_types=1);

namespace App\Application\Command\Classroom\JoinClassroom;

use App\Application\Bus\CommandInput;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\DisplayName;
use App\Domain\Classroom\JoinCode;
use App\Domain\Family\ChildId;

/**
 * @implements CommandInput<JoinClassroomOutput>
 */
final readonly class JoinClassroomInput implements CommandInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
        public JoinCode $joinCode,
        public DisplayName $displayName,
    ) {
    }
}
