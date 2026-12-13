<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Invitations\DeleteInvitation;

use App\Application\Bus\CommandBus;
use App\Application\Command\Family\DeleteInvitation\DeleteInvitationInput;
use App\Domain\Family\InvitationId;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * DELETE /api/invitations/{invitationId} : l'adulte invité refuse, ou un parent de l'enfant annule.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class DeleteInvitationAction
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    #[Route('/invitations/{invitationId}', name: 'invitations_delete', requirements: ['invitationId' => Requirement::UUID_V4], methods: ['DELETE'])]
    public function __invoke(InvitationId $invitationId, #[CurrentUser] AdultUser $user): Response
    {
        $this->commandBus->dispatch(new DeleteInvitationInput($user->id(), $invitationId));

        return new Response(status: 204);
    }
}
