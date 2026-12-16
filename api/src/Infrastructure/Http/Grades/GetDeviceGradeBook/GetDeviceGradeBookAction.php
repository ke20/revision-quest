<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Grades\GetDeviceGradeBook;

use App\Application\Bus\QueryBus;
use App\Application\Query\Grade\GetDeviceGradeBook\GetDeviceGradeBookInput;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\DeviceCookie;
use App\Infrastructure\Http\Grades\GradeJson;
use App\Infrastructure\Http\Grades\GradeRequest;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;

/**
 * GET /api/devices/me/children/{childId}/grades : ses notes, pour l'enfant dans le jeu, sur un appareil familial.
 */
#[AsController]
final readonly class GetDeviceGradeBookAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/devices/me/children/{childId}/grades', name: 'devices_me_child_grades', requirements: ['childId' => Requirement::UUID_V4], methods: ['GET'])]
    public function __invoke(ChildId $childId, Request $request): JsonResponse
    {
        $key = DeviceCookie::requiredKey($request);
        $year = GradeRequest::year($request);
        if ($year instanceof JsonResponse) {
            return $year;
        }

        return new JsonResponse(
            GradeJson::book($this->queryBus->ask(new GetDeviceGradeBookInput($key, $childId, $year))),
            headers: ['Cache-Control' => 'no-store'],
        );
    }
}
