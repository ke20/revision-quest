<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms\GetClassroomChildProgress;

use App\Application\Bus\QueryBus;
use App\Application\Query\Classroom\GetClassroomChildProgress\GetClassroomChildProgressInput;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\Children\ProgressJson;
use App\Infrastructure\Http\Classrooms\ClassroomJson;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * GET /api/classrooms/{classroomId}/children/{childId}/progress : le suivi d'un élève de la classe (enseignant).
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class GetClassroomChildProgressAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/classrooms/{classroomId}/children/{childId}/progress', name: 'classrooms_child_progress', requirements: ['classroomId' => Requirement::UUID_V4, 'childId' => Requirement::UUID_V4], methods: ['GET'])]
    public function __invoke(ClassroomId $classroomId, ChildId $childId, #[CurrentUser] AdultUser $user): JsonResponse
    {
        $progress = $this->queryBus->ask(new GetClassroomChildProgressInput($user->id(), $classroomId, $childId));

        return new JsonResponse(
            [
                'classroomId' => $progress->classroomId,
                'member' => ClassroomJson::member($progress->member),
                'subjects' => $progress->subjects,
                'worlds' => array_map(ProgressJson::world(...), $progress->worlds),
                'playTime' => ProgressJson::playTime($progress->playTime),
            ],
            headers: ['Cache-Control' => 'no-store'],
        );
    }
}
