<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Children\DeleteChild;

use App\Application\Bus\CommandBus;
use App\Application\Command\Family\RequestChildDeletion\RequestChildDeletionInput;
use App\Application\Query\Family\PendingDeletionOutput;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\Children\ChildJson;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * DELETE /api/children/{childId} : seul parent, supprimé tout de suite (204) ; sinon suppression en attente (202).
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class DeleteChildAction
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    #[Route('/children/{childId}', name: 'children_delete', requirements: ['childId' => Requirement::UUID_V4], methods: ['DELETE'])]
    public function __invoke(ChildId $childId, #[CurrentUser] AdultUser $user): Response
    {
        $pending = $this->commandBus->dispatch(new RequestChildDeletionInput($user->id(), $childId))->pendingDeletion;
        if (!$pending instanceof PendingDeletionOutput) {
            return new Response(status: 204);
        }

        return new JsonResponse(ChildJson::pendingDeletion($pending), 202, ['Cache-Control' => 'no-store']);
    }
}
