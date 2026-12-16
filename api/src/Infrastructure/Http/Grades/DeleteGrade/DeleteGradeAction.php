<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Grades\DeleteGrade;

use App\Application\Bus\CommandBus;
use App\Application\Command\Grade\DeleteGrade\DeleteGradeInput;
use App\Domain\Family\ChildId;
use App\Domain\Grade\GradeId;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * DELETE /api/children/{childId}/grades/{gradeId} : supprimer une note.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class DeleteGradeAction
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    #[Route('/children/{childId}/grades/{gradeId}', name: 'grades_delete', requirements: ['childId' => Requirement::UUID_V4, 'gradeId' => Requirement::UUID_V4], methods: ['DELETE'])]
    public function __invoke(ChildId $childId, GradeId $gradeId, #[CurrentUser] AdultUser $user): Response
    {
        $this->commandBus->dispatch(new DeleteGradeInput($user->id(), $childId, $gradeId));

        return new Response(status: 204);
    }
}
