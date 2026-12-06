<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Devices\ListDeviceChildren;

use App\Application\Bus\QueryBus;
use App\Application\Query\Device\ListDeviceChildren\ListDeviceChildrenInput;
use App\Infrastructure\Http\DeviceCookie;
use App\Infrastructure\Http\Devices\DeviceJson;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;

/**
 * GET /api/devices/me/children : les enfants reliés à cet appareil (cookie rq_device).
 */
#[AsController]
final readonly class ListDeviceChildrenAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/devices/me/children', name: 'devices_my_children', methods: ['GET'])]
    public function __invoke(Request $request): JsonResponse
    {
        $output = $this->queryBus->ask(new ListDeviceChildrenInput(DeviceCookie::requiredKey($request)));

        return new JsonResponse(array_map(DeviceJson::child(...), $output->children), headers: ['Cache-Control' => 'no-store']);
    }
}
