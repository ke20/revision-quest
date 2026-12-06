<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Devices\RemoveDeviceChild;

use App\Application\Bus\CommandBus;
use App\Application\Command\Device\RemoveDeviceChild\RemoveDeviceChildInput;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\DeviceCookie;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;

/**
 * DELETE /api/devices/me/children/{childId} : « Retirer mon profil de cet appareil ».
 */
#[AsController]
final readonly class RemoveDeviceChildAction
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    #[Route('/devices/me/children/{childId}', name: 'devices_remove_child', requirements: ['childId' => Requirement::UUID_V4], methods: ['DELETE'])]
    public function __invoke(ChildId $childId, Request $request): Response
    {
        $this->commandBus->dispatch(new RemoveDeviceChildInput(DeviceCookie::requiredKey($request), $childId));

        return new Response(status: 204);
    }
}
