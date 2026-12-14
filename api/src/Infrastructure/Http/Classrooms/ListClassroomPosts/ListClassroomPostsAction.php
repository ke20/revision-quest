<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms\ListClassroomPosts;

use App\Application\Bus\QueryBus;
use App\Application\Query\Classroom\ListClassroomPosts\ListClassroomPostsInput;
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
 * GET /api/classrooms/{classroomId}/devices : les postes préparés pour la classe (enseignant).
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class ListClassroomPostsAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/classrooms/{classroomId}/devices', name: 'classrooms_posts', requirements: ['classroomId' => Requirement::UUID_V4], methods: ['GET'])]
    public function __invoke(ClassroomId $classroomId, #[CurrentUser] AdultUser $user): JsonResponse
    {
        $output = $this->queryBus->ask(new ListClassroomPostsInput($user->id(), $classroomId));

        return new JsonResponse(array_map(ClassroomJson::post(...), $output->posts), headers: ['Cache-Control' => 'no-store']);
    }
}
