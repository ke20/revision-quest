<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Devices\RevokeDevice;

use App\Application\Bus\CommandBus;
use App\Application\Command\Device\RevokeDevice\RevokeDeviceInput;
use App\Domain\Device\DeviceId;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * DELETE /api/devices/{deviceId} : délie l'appareil des enfants de ce parent.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class RevokeDeviceAction
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    #[Route('/devices/{deviceId}', name: 'devices_revoke', requirements: ['deviceId' => Requirement::UUID_V4], methods: ['DELETE'])]
    public function __invoke(DeviceId $deviceId, #[CurrentUser] AdultUser $user): Response
    {
        $this->commandBus->dispatch(new RevokeDeviceInput($user->id(), $deviceId));

        return new Response(status: 204);
    }
}
