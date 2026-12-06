<?php

declare(strict_types=1);

namespace App\Application\Command\Device\LockDevice;

use App\Application\Bus\CommandInput;
use App\Domain\Device\DeviceKey;

/**
 * @implements CommandInput<LockDeviceOutput>
 */
final readonly class LockDeviceInput implements CommandInput
{
    public function __construct(
        public DeviceKey $deviceKey,
    ) {
    }
}
