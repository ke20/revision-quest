<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms\RenameClassroom;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Classroom\RenameClassroom\RenameClassroomInput;
use App\Application\Query\Classroom\GetClassroom\GetClassroomInput;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Classroom\ClassroomName;
use App\Infrastructure\Http\Classrooms\ClassroomJson;
use App\Infrastructure\Http\JsonPayload;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * PATCH /api/classrooms/{classroomId} : renommer une classe (enseignant).
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class RenameClassroomAction
{
    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/classrooms/{classroomId}', name: 'classrooms_rename', requirements: ['classroomId' => Requirement::UUID_V4], methods: ['PATCH'])]
    public function __invoke(ClassroomId $classroomId, #[CurrentUser] AdultUser $user, #[JsonPayload] RenameClassroomPayload $payload): JsonResponse
    {
        $this->commandBus->dispatch(new RenameClassroomInput($user->id(), $classroomId, ClassroomName::fromString($payload->name)));
        $classroom = $this->queryBus->ask(new GetClassroomInput($user->id(), $classroomId))->classroom;

        return new JsonResponse(ClassroomJson::of($classroom), headers: ['Cache-Control' => 'no-store']);
    }
}
