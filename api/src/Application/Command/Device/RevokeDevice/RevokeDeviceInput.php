<?php

declare(strict_types=1);

namespace App\Application\Command\Device\RevokeDevice;

use App\Application\Bus\CommandInput;
use App\Domain\Account\AdultId;
use App\Domain\Device\DeviceId;

/**
 * @implements CommandInput<RevokeDeviceOutput>
 */
final readonly class RevokeDeviceInput implements CommandInput
{
    public function __construct(
        public AdultId $adultId,
        public DeviceId $deviceId,
    ) {
    }
}
