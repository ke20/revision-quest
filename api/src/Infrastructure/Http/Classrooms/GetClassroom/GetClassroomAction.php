<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms\GetClassroom;

use App\Application\Bus\QueryBus;
use App\Application\Query\Classroom\GetClassroom\GetClassroomInput;
use App\Domain\Classroom\ClassroomId;
use App\Infrastructure\Http\Classrooms\ClassroomJson;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * GET /api/classrooms/{classroomId} : une classe et ses élèves (enseignant).
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class GetClassroomAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/classrooms/{classroomId}', name: 'classrooms_get', requirements: ['classroomId' => Requirement::UUID_V4], methods: ['GET'])]
    public function __invoke(ClassroomId $classroomId, #[CurrentUser] AdultUser $user): JsonResponse
    {
        $detail = $this->queryBus->ask(new GetClassroomInput($user->id(), $classroomId));

        return new JsonResponse(ClassroomJson::detail($detail), headers: ['Cache-Control' => 'no-store']);
    }
}
