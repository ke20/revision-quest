<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Devices\LockDevice;

use App\Application\Bus\CommandBus;
use App\Application\Command\Device\LockDevice\LockDeviceInput;
use App\Infrastructure\Http\DeviceCookie;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;

/**
 * POST /api/devices/me/lock : « Terminer ma session » sur un poste partagé.
 */
#[AsController]
final readonly class LockDeviceAction
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    #[Route('/devices/me/lock', name: 'devices_lock', methods: ['POST'])]
    public function __invoke(Request $request): Response
    {
        $this->commandBus->dispatch(new LockDeviceInput(DeviceCookie::requiredKey($request)));

        return new Response(status: 204);
    }
}
