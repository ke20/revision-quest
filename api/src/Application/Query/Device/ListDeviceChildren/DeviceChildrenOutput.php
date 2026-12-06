<?php

declare(strict_types=1);

namespace App\Application\Query\Device\ListDeviceChildren;

use App\Application\Bus\Output;
use App\Application\Query\Device\DeviceChildOutput;

final readonly class DeviceChildrenOutput implements Output
{
    /**
     * @param list<DeviceChildOutput> $children du plus anciennement relié au plus récent
     */
    public function __construct(
        public array $children,
    ) {
    }
}
