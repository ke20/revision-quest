<?php

declare(strict_types=1);

namespace App\Application\Command\Classroom\RemoveClassroomPost;

use App\Application\Bus\CommandInput;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Device\DeviceId;

/**
 * @implements CommandInput<RemoveClassroomPostOutput>
 */
final readonly class RemoveClassroomPostInput implements CommandInput
{
    public function __construct(
        public AdultId $adultId,
        public ClassroomId $classroomId,
        public DeviceId $deviceId,
    ) {
    }
}
