<?php

declare(strict_types=1);

namespace App\Application\Command\Device\RemoveDeviceChild;

use App\Application\Bus\CommandHandler;
use App\Application\Service\DeviceLocator;

/**
 * « Retirer mon profil de cet appareil » ; sur un poste partagé, seulement l'enfant déverrouillé. Pas relié : rien ne
 * change.
 */
final readonly class RemoveDeviceChildHandler implements CommandHandler
{
    public function __construct(
        private DeviceLocator $locator,
    ) {
    }

    public function __invoke(RemoveDeviceChildInput $input): RemoveDeviceChildOutput
    {
        $this->locator->get($input->deviceKey)->removeChild($input->childId);

        return new RemoveDeviceChildOutput();
    }
}
