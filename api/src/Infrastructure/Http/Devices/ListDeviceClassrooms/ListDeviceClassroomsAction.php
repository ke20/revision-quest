<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Devices\ListDeviceClassrooms;

use App\Application\Bus\QueryBus;
use App\Application\Query\Device\ListDeviceClassrooms\ListDeviceClassroomsInput;
use App\Infrastructure\Http\DeviceCookie;
use App\Infrastructure\Http\Devices\DeviceJson;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;

/**
 * GET /api/devices/me/classrooms : les classes de ce poste et leurs élèves (cookie rq_device).
 */
#[AsController]
final readonly class ListDeviceClassroomsAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/devices/me/classrooms', name: 'devices_my_classrooms', methods: ['GET'])]
    public function __invoke(Request $request): JsonResponse
    {
        $output = $this->queryBus->ask(new ListDeviceClassroomsInput(DeviceCookie::requiredKey($request)));

        return new JsonResponse(array_map(DeviceJson::classroom(...), $output->classrooms), headers: ['Cache-Control' => 'no-store']);
    }
}
