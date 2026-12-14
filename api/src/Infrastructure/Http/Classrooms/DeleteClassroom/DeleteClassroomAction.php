<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms\DeleteClassroom;

use App\Application\Bus\CommandBus;
use App\Application\Command\Classroom\DeleteClassroom\DeleteClassroomInput;
use App\Domain\Classroom\ClassroomId;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * DELETE /api/classrooms/{classroomId} : supprimer une classe (les parents des élèves sont prévenus par e-mail).
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class DeleteClassroomAction
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    #[Route('/classrooms/{classroomId}', name: 'classrooms_delete', requirements: ['classroomId' => Requirement::UUID_V4], methods: ['DELETE'])]
    public function __invoke(ClassroomId $classroomId, #[CurrentUser] AdultUser $user): Response
    {
        $this->commandBus->dispatch(new DeleteClassroomInput($user->id(), $classroomId));

        return new Response(status: 204);
    }
}
