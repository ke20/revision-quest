<?php

declare(strict_types=1);

namespace App\Application\Command\Device\ForgetDevice;

use App\Application\Bus\CommandHandler;
use App\Application\Service\DeviceLocator;
use App\Domain\Device\DeviceRepository;

/**
 * « Oublier cet appareil » (appareil familial) : il est supprimé avec ses liens. Refusé sur un poste partagé, où
 * chaque enfant retire son profil.
 */
final readonly class ForgetDeviceHandler implements CommandHandler
{
    public function __construct(
        private DeviceLocator $locator,
        private DeviceRepository $devices,
    ) {
    }

    public function __invoke(ForgetDeviceInput $input): ForgetDeviceOutput
    {
        $device = $this->locator->get($input->deviceKey);
        $device->assertForgettable();
        $this->devices->remove($device);

        return new ForgetDeviceOutput();
    }
}
