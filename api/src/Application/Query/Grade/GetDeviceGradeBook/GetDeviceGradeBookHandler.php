<?php

declare(strict_types=1);

namespace App\Application\Query\Grade\GetDeviceGradeBook;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Grade\GradeBookOutput;
use App\Application\Service\DeviceLocator;
use App\Application\Service\GradeBookReader;
use App\Domain\Device\Exception\DeviceActionRefusedException;
use App\Domain\Grade\Grade;
use App\Domain\Grade\SchoolYear;

/**
 * Les notes d'un enfant (6e et après), sur un appareil familial relié à lui, déverrouillé si son code est demandé.
 * Jamais sur un poste partagé ni un poste de classe : d'autres enfants s'en servent.
 */
final readonly class GetDeviceGradeBookHandler implements QueryHandler
{
    public function __construct(
        private DeviceLocator $locator,
        private GradeBookReader $reader,
    ) {
    }

    public function __invoke(GetDeviceGradeBookInput $input): GradeBookOutput
    {
        $device = $this->locator->get($input->deviceKey);
        $device->assertUnlocked($input->childId);
        if ($device->isShared()) {
            throw DeviceActionRefusedException::sharedDevice();
        }
        $child = $device->linkOf($input->childId)->child();
        Grade::assertAvailableFor($child);

        return $this->reader->read($child->id(), $input->year ?? SchoolYear::current());
    }
}
