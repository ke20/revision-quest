<?php

declare(strict_types=1);

namespace App\Application\Command\Device\LockDevice;

use App\Application\Bus\CommandHandler;
use App\Application\Service\DeviceLocator;

/**
 * « Terminer ma session » sur un poste partagé : plus aucun enfant déverrouillé.
 */
final readonly class LockDeviceHandler implements CommandHandler
{
    public function __construct(
        private DeviceLocator $locator,
    ) {
    }

    public function __invoke(LockDeviceInput $input): LockDeviceOutput
    {
        $this->locator->get($input->deviceKey)->lock();

        return new LockDeviceOutput();
    }
}
