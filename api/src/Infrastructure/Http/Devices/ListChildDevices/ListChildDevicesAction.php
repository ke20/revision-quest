<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Devices\ListChildDevices;

use App\Application\Bus\QueryBus;
use App\Application\Query\Device\ListChildDevices\ListChildDevicesInput;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\Devices\DeviceJson;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * GET /api/children/{childId}/devices : les appareils reliés à cet enfant.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class ListChildDevicesAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/children/{childId}/devices', name: 'devices_list_for_child', requirements: ['childId' => Requirement::UUID_V4], methods: ['GET'])]
    public function __invoke(ChildId $childId, #[CurrentUser] AdultUser $user): JsonResponse
    {
        $output = $this->queryBus->ask(new ListChildDevicesInput($user->id(), $childId));

        return new JsonResponse(array_map(DeviceJson::device(...), $output->devices), headers: ['Cache-Control' => 'no-store']);
    }
}
