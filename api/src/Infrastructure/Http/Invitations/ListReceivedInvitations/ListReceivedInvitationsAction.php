<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Invitations\ListReceivedInvitations;

use App\Application\Bus\QueryBus;
use App\Application\Query\Family\ListReceivedInvitations\ListReceivedInvitationsInput;
use App\Infrastructure\Http\Invitations\InvitationJson;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * GET /api/me/invitations : les invitations reçues à l'adresse du compte.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class ListReceivedInvitationsAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/me/invitations', name: 'invitations_list_received', methods: ['GET'])]
    public function __invoke(#[CurrentUser] AdultUser $user): JsonResponse
    {
        $output = $this->queryBus->ask(new ListReceivedInvitationsInput($user->id()));

        return new JsonResponse(array_map(InvitationJson::received(...), $output->invitations), headers: ['Cache-Control' => 'no-store']);
    }
}
