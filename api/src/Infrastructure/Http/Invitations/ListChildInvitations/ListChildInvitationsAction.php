<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Invitations\ListChildInvitations;

use App\Application\Bus\QueryBus;
use App\Application\Query\Family\ListChildInvitations\ListChildInvitationsInput;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\Invitations\InvitationJson;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * GET /api/children/{childId}/invitations : les invitations en attente pour cet enfant.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class ListChildInvitationsAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/children/{childId}/invitations', name: 'invitations_list_child', requirements: ['childId' => Requirement::UUID_V4], methods: ['GET'])]
    public function __invoke(ChildId $childId, #[CurrentUser] AdultUser $user): JsonResponse
    {
        $output = $this->queryBus->ask(new ListChildInvitationsInput($user->id(), $childId));

        return new JsonResponse(array_map(InvitationJson::of(...), $output->invitations), headers: ['Cache-Control' => 'no-store']);
    }
}
