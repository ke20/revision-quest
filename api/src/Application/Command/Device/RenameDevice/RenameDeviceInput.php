<?php

declare(strict_types=1);

namespace App\Application\Command\Device\RenameDevice;

use App\Application\Bus\CommandInput;
use App\Domain\Account\AdultId;
use App\Domain\Device\DeviceId;
use App\Domain\Device\DeviceLabel;

/**
 * @implements CommandInput<RenameDeviceOutput>
 */
final readonly class RenameDeviceInput implements CommandInput
{
    public function __construct(
        public AdultId $adultId,
        public DeviceId $deviceId,
        public DeviceLabel $label,
    ) {
    }
}
