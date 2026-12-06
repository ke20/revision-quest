<?php

declare(strict_types=1);

namespace App\Application\Query\Device\ListChildDevices;

use App\Application\Bus\Output;
use App\Application\Query\Device\DeviceOutput;

final readonly class DevicesOutput implements Output
{
    /**
     * @param list<DeviceOutput> $devices du plus ancien au plus récent
     */
    public function __construct(
        public array $devices,
    ) {
    }
}
