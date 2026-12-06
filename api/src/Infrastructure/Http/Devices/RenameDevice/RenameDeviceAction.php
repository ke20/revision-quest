<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Devices\RenameDevice;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Device\RenameDevice\RenameDeviceInput;
use App\Application\Query\Device\GetDevice\GetDeviceInput;
use App\Domain\Device\DeviceId;
use App\Domain\Device\DeviceLabel;
use App\Infrastructure\Http\Devices\DeviceJson;
use App\Infrastructure\Http\JsonPayload;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * PATCH /api/devices/{deviceId} : renommer un appareil relié à l'un de ses enfants.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class RenameDeviceAction
{
    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/devices/{deviceId}', name: 'devices_rename', requirements: ['deviceId' => Requirement::UUID_V4], methods: ['PATCH'])]
    public function __invoke(DeviceId $deviceId, #[CurrentUser] AdultUser $user, #[JsonPayload] RenameDevicePayload $payload): JsonResponse
    {
        $this->commandBus->dispatch(new RenameDeviceInput($user->id(), $deviceId, DeviceLabel::fromString($payload->label)));
        $device = $this->queryBus->ask(new GetDeviceInput($user->id(), $deviceId));

        return new JsonResponse(DeviceJson::device($device), headers: ['Cache-Control' => 'no-store']);
    }
}
