<?php

declare(strict_types=1);

namespace App\Application\Query\Device\ListDeviceChildren;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Device\DeviceChildOutput;
use App\Application\Service\DeviceLocator;
use App\Domain\Classroom\Classroom;
use App\Domain\Family\Child;

/**
 * Les enfants reliés à l'appareil de cette clé (aucun si les parents l'ont retiré). Un élève entré par la liste de sa
 * classe n'y est que déverrouillé : sinon son pseudo et son avatar se verraient de quiconque est devant le poste ; il
 * revient par la liste de la classe (ListDeviceClassrooms).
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

        $shown = array_filter(
            $device->children(),
            static fn (Child $child): bool => !$device->linkOf($child->id())->classroom() instanceof Classroom || $device->isUnlocked($child->id()),
        );

        return new DeviceChildrenOutput(array_values(array_map(static fn (Child $child): DeviceChildOutput => DeviceChildOutput::of($device, $child), $shown)));
    }
}
