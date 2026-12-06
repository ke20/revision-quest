<?php

declare(strict_types=1);

namespace App\Application\Command\Device\RemoveDeviceChild;

use App\Application\Bus\CommandInput;
use App\Domain\Device\DeviceKey;
use App\Domain\Family\ChildId;

/**
 * @implements CommandInput<RemoveDeviceChildOutput>
 */
final readonly class RemoveDeviceChildInput implements CommandInput
{
    public function __construct(
        public DeviceKey $deviceKey,
        public ChildId $childId,
    ) {
    }
}
