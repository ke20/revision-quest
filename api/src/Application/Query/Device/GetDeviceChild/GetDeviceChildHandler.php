<?php

declare(strict_types=1);

namespace App\Application\Query\Device\GetDeviceChild;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Device\DeviceChildOutput;
use App\Application\Service\DeviceLocator;

/**
 * Un enfant relié à l'appareil de cette clé.
 */
final readonly class GetDeviceChildHandler implements QueryHandler
{
    public function __construct(
        private DeviceLocator $locator,
    ) {
    }

    public function __invoke(GetDeviceChildInput $input): DeviceChildOutput
    {
        $device = $this->locator->get($input->deviceKey);

        return DeviceChildOutput::of($device, $device->linkOf($input->childId)->child());
    }
}
