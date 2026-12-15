<?php

declare(strict_types=1);

namespace App\Application\Query\Device\ListDeviceChildren;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Device\DeviceChildOutput;
use App\Application\Service\DeviceLocator;
use App\Domain\Family\Child;

/**
 * Les enfants reliés à l'appareil de cette clé (aucun si les parents l'ont retiré), verrouillés compris : sur un poste
 * de classe, pseudos et noms vus en classe peuvent se voir des camarades (choix de l'utilisateur, 15/12/2026).
 */
final readonly class ListDeviceChildrenHandler implements QueryHandler
{
    public function __construct(
        private DeviceLocator $locator,
    ) {
    }

    public function __invoke(ListDeviceChildrenInput $input): DeviceChildrenOutput
    {
        $device = $this->locator->get($input->deviceKey);

        return new DeviceChildrenOutput(array_map(static fn (Child $child): DeviceChildOutput => DeviceChildOutput::of($device, $child), $device->children()));
    }
}
