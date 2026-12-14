<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms\ListClassrooms;

use App\Application\Bus\QueryBus;
use App\Application\Query\Classroom\ListClassrooms\ListClassroomsInput;
use App\Infrastructure\Http\Classrooms\ClassroomJson;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * GET /api/classrooms : ses classes (enseignant).
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class ListClassroomsAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/classrooms', name: 'classrooms_list', methods: ['GET'])]
    public function __invoke(#[CurrentUser] AdultUser $user): JsonResponse
    {
        $classrooms = $this->queryBus->ask(new ListClassroomsInput($user->id()))->classrooms;

        return new JsonResponse(array_map(ClassroomJson::of(...), $classrooms), headers: ['Cache-Control' => 'no-store']);
    }
}
