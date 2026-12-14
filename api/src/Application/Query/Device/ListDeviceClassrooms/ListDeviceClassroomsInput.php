<?php

declare(strict_types=1);

namespace App\Application\Query\Device\ListDeviceClassrooms;

use App\Application\Bus\QueryInput;
use App\Domain\Device\DeviceKey;

/**
 * @implements QueryInput<DeviceClassroomsOutput>
 */
final readonly class ListDeviceClassroomsInput implements QueryInput
{
    public function __construct(
        public DeviceKey $deviceKey,
    ) {
    }
}
