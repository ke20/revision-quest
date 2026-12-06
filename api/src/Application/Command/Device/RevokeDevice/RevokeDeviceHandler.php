<?php

declare(strict_types=1);

namespace App\Application\Command\Device\RevokeDevice;

use App\Application\Bus\CommandHandler;
use App\Domain\Device\DeviceRepository;

/**
 * Un parent retire un appareil : il le délie de ses enfants. Les enfants d'une autre famille reliés au même appareil
 * le restent.
 */
final readonly class RevokeDeviceHandler implements CommandHandler
{
    public function __construct(
        private DeviceRepository $devices,
    ) {
    }

    public function __invoke(RevokeDeviceInput $input): RevokeDeviceOutput
    {
        $this->devices->getForGuardian($input->deviceId, $input->adultId)->unlinkChildrenOf($input->adultId);

        return new RevokeDeviceOutput();
    }
}
