<?php

declare(strict_types=1);

namespace App\Application\Query\Device\GetDeviceChild;

use App\Application\Bus\QueryInput;
use App\Application\Query\Device\DeviceChildOutput;
use App\Domain\Device\DeviceKey;
use App\Domain\Family\ChildId;

/**
 * @implements QueryInput<DeviceChildOutput>
 */
final readonly class GetDeviceChildInput implements QueryInput
{
    public function __construct(
        public DeviceKey $deviceKey,
        public ChildId $childId,
    ) {
    }
}
