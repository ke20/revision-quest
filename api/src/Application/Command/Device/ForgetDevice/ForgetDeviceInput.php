<?php

declare(strict_types=1);

namespace App\Application\Command\Device\ForgetDevice;

use App\Application\Bus\CommandInput;
use App\Domain\Device\DeviceKey;

/**
 * @implements CommandInput<ForgetDeviceOutput>
 */
final readonly class ForgetDeviceInput implements CommandInput
{
    public function __construct(
        public DeviceKey $deviceKey,
    ) {
    }
}
