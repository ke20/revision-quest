<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Invitations\AcceptInvitation;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Family\AcceptInvitation\AcceptInvitationInput;
use App\Application\Query\Family\GetChild\GetChildInput;
use App\Domain\Family\InvitationId;
use App\Infrastructure\Http\Children\ChildJson;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * POST /api/invitations/{invitationId}/accept : l'adulte connecté avec l'adresse invitée devient parent de l'enfant.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class AcceptInvitationAction
{
    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/invitations/{invitationId}/accept', name: 'invitations_accept', requirements: ['invitationId' => Requirement::UUID_V4], methods: ['POST'])]
    public function __invoke(InvitationId $invitationId, #[CurrentUser] AdultUser $user): JsonResponse
    {
        $childId = $this->commandBus->dispatch(new AcceptInvitationInput($user->id(), $invitationId))->childId;

        return new JsonResponse(ChildJson::of($this->queryBus->ask(new GetChildInput($user->id(), $childId))), headers: ['Cache-Control' => 'no-store']);
    }
}
