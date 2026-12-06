<?php

declare(strict_types=1);

namespace App\Application\Query\Device\ListChildDevices;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Device\DeviceOutput;
use App\Domain\Device\DeviceRepository;
use App\Domain\Family\ChildRepository;

/**
 * Les appareils reliés à un enfant, pour l'un de ses parents.
 */
final readonly class ListChildDevicesHandler implements QueryHandler
{
    public function __construct(
        private ChildRepository $children,
        private DeviceRepository $devices,
    ) {
    }

    public function __invoke(ListChildDevicesInput $input): DevicesOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);

        return new DevicesOutput(array_map(DeviceOutput::of(...), $this->devices->findByChild($child->id())));
    }
}
