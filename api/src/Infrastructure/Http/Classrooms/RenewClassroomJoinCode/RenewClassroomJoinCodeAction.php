<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms\RenewClassroomJoinCode;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Classroom\RenewClassroomJoinCode\RenewClassroomJoinCodeInput;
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
 * POST /api/classrooms/{classroomId}/join-code : changer le code de la classe (l'ancien ne marche plus).
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class RenewClassroomJoinCodeAction
{
    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/classrooms/{classroomId}/join-code', name: 'classrooms_join_code', requirements: ['classroomId' => Requirement::UUID_V4], methods: ['POST'])]
    public function __invoke(ClassroomId $classroomId, #[CurrentUser] AdultUser $user): JsonResponse
    {
        $this->commandBus->dispatch(new RenewClassroomJoinCodeInput($user->id(), $classroomId));
        $classroom = $this->queryBus->ask(new GetClassroomInput($user->id(), $classroomId))->classroom;

        return new JsonResponse(ClassroomJson::of($classroom), headers: ['Cache-Control' => 'no-store']);
    }
}
