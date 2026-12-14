<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms\LeaveClassroom;

use App\Application\Bus\CommandBus;
use App\Application\Command\Classroom\LeaveClassroom\LeaveClassroomInput;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Family\ChildId;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * DELETE /api/children/{childId}/classrooms/{classroomId} : retirer son enfant d'une classe.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class LeaveClassroomAction
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    #[Route('/children/{childId}/classrooms/{classroomId}', name: 'classrooms_leave', requirements: ['childId' => Requirement::UUID_V4, 'classroomId' => Requirement::UUID_V4], methods: ['DELETE'])]
    public function __invoke(ChildId $childId, ClassroomId $classroomId, #[CurrentUser] AdultUser $user): Response
    {
        $this->commandBus->dispatch(new LeaveClassroomInput($user->id(), $childId, $classroomId));

        return new Response(status: 204);
    }
}
