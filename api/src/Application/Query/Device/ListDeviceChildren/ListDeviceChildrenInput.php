<?php

declare(strict_types=1);

namespace App\Application\Query\Device\ListDeviceChildren;

use App\Application\Bus\QueryInput;
use App\Domain\Device\DeviceKey;

/**
 * @implements QueryInput<DeviceChildrenOutput>
 */
final readonly class ListDeviceChildrenInput implements QueryInput
{
    public function __construct(
        public DeviceKey $deviceKey,
    ) {
    }
}
