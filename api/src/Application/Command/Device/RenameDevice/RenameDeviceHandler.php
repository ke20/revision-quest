<?php

declare(strict_types=1);

namespace App\Application\Command\Device\RenameDevice;

use App\Application\Bus\CommandHandler;
use App\Domain\Device\DeviceRepository;

/**
 * Un parent d'un enfant relié renomme l'appareil.
 */
final readonly class RenameDeviceHandler implements CommandHandler
{
    public function __construct(
        private DeviceRepository $devices,
    ) {
    }

    public function __invoke(RenameDeviceInput $input): RenameDeviceOutput
    {
        $this->devices->getForGuardian($input->deviceId, $input->adultId)->rename($input->label);

        return new RenameDeviceOutput();
    }
}
