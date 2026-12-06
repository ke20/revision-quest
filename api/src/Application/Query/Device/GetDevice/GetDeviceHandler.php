<?php

declare(strict_types=1);

namespace App\Application\Query\Device\GetDevice;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Device\DeviceOutput;
use App\Domain\Device\DeviceRepository;

final readonly class GetDeviceHandler implements QueryHandler
{
    public function __construct(
        private DeviceRepository $devices,
    ) {
    }

    public function __invoke(GetDeviceInput $input): DeviceOutput
    {
        return DeviceOutput::of($this->devices->getForGuardian($input->deviceId, $input->adultId));
    }
}
