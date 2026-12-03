<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Children\LeaveChild;

use App\Application\Bus\CommandBus;
use App\Application\Command\Family\LeaveChild\LeaveChildInput;
use App\Domain\Family\ChildId;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * DELETE /api/children/{childId}/guardians/me : ne plus suivre cet enfant (le seul parent ne peut pas : 409).
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class LeaveChildAction
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    #[Route('/children/{childId}/guardians/me', name: 'children_leave', requirements: ['childId' => Requirement::UUID_V4], methods: ['DELETE'])]
    public function __invoke(ChildId $childId, #[CurrentUser] AdultUser $user): Response
    {
        $this->commandBus->dispatch(new LeaveChildInput($user->id(), $childId));

        return new Response(status: 204);
    }
}
