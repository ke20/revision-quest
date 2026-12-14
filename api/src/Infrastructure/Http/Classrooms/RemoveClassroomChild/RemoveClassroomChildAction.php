<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms\RemoveClassroomChild;

use App\Application\Bus\CommandBus;
use App\Application\Command\Classroom\RemoveClassroomChild\RemoveClassroomChildInput;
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
 * DELETE /api/classrooms/{classroomId}/children/{childId} : retirer un élève de sa classe (enseignant ; les parents de
 * l'enfant sont prévenus par e-mail).
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class RemoveClassroomChildAction
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    #[Route('/classrooms/{classroomId}/children/{childId}', name: 'classrooms_remove_child', requirements: ['classroomId' => Requirement::UUID_V4, 'childId' => Requirement::UUID_V4], methods: ['DELETE'])]
    public function __invoke(ClassroomId $classroomId, ChildId $childId, #[CurrentUser] AdultUser $user): Response
    {
        $this->commandBus->dispatch(new RemoveClassroomChildInput($user->id(), $classroomId, $childId));

        return new Response(status: 204);
    }
}
