<?php

declare(strict_types=1);

namespace App\Application\Command\Device\UnlockDeviceChild;

use App\Application\Bus\CommandHandler;
use App\Application\Service\ChildPinVerifier;
use App\Application\Service\DeviceLocator;
use App\Domain\Device\DeviceChild;

/**
 * Un enfant se déverrouille avec son code, là où l'appareil le demande (Device::requiresPin()). Après
 * DeviceChild::MAX_PIN_ATTEMPTS codes faux de suite, son profil est retiré de l'appareil. Code pas demandé : déjà
 * déverrouillé.
 */
final readonly class UnlockDeviceChildHandler implements CommandHandler
{
    public function __construct(
        private DeviceLocator $locator,
        private ChildPinVerifier $pins,
    ) {
    }

    public function __invoke(UnlockDeviceChildInput $input): UnlockDeviceChildOutput
    {
        $device = $this->locator->get($input->deviceKey);
        $child = $device->linkOf($input->childId)->child();
        if (!$device->requiresPin($input->childId)) {
            return new UnlockDeviceChildOutput(true, DeviceChild::MAX_PIN_ATTEMPTS);
        }
        if ($this->pins->matches($child, $input->pin)) {
            $device->unlock($input->childId);

            return new UnlockDeviceChildOutput(true, DeviceChild::MAX_PIN_ATTEMPTS);
        }

        return new UnlockDeviceChildOutput(false, $device->recordWrongPin($input->childId));
    }
}
