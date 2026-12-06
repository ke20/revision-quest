<?php

declare(strict_types=1);

namespace App\Application\Query\Device\GetDevice;

use App\Application\Bus\QueryInput;
use App\Application\Query\Device\DeviceOutput;
use App\Domain\Account\AdultId;
use App\Domain\Device\DeviceId;

/**
 * @implements QueryInput<DeviceOutput>
 */
final readonly class GetDeviceInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
        public DeviceId $deviceId,
    ) {
    }
}
