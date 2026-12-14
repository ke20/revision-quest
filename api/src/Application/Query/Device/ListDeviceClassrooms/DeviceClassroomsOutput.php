<?php

declare(strict_types=1);

namespace App\Application\Query\Device\ListDeviceClassrooms;

use App\Application\Bus\Output;

final readonly class DeviceClassroomsOutput implements Output
{
    /**
     * @param list<DeviceClassroomOutput> $classrooms par nom
     */
    public function __construct(
        public array $classrooms,
    ) {
    }
}
