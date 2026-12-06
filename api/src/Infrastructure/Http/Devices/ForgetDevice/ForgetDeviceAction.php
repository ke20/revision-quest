<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Devices\ForgetDevice;

use App\Application\Bus\CommandBus;
use App\Application\Command\Device\ForgetDevice\ForgetDeviceInput;
use App\Infrastructure\Http\DeviceCookie;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;

/**
 * DELETE /api/devices/me : « Oublier cet appareil » (appareil familial) ; le cookie est effacé.
 */
#[AsController]
final readonly class ForgetDeviceAction
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    #[Route('/devices/me', name: 'devices_forget', methods: ['DELETE'])]
    public function __invoke(Request $request): Response
    {
        $this->commandBus->dispatch(new ForgetDeviceInput(DeviceCookie::requiredKey($request)));
        $response = new Response(status: 204);
        DeviceCookie::clear($response, $request->isSecure());

        return $response;
    }
}
