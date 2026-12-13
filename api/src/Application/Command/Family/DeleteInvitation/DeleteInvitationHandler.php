<?php

declare(strict_types=1);

namespace App\Application\Command\Family\DeleteInvitation;

use App\Application\Bus\CommandHandler;
use App\Domain\Account\AdultRepository;
use App\Domain\Family\Exception\InvitationNotFoundException;
use App\Domain\Family\Invitation;
use App\Domain\Family\InvitationRepository;

/**
 * L'adulte invité refuse l'invitation, ou un parent de l'enfant l'annule. Pour tout autre adulte, elle n'existe pas.
 */
final readonly class DeleteInvitationHandler implements CommandHandler
{
    public function __construct(
        private AdultRepository $adults,
        private InvitationRepository $invitations,
    ) {
    }

    public function __invoke(DeleteInvitationInput $input): DeleteInvitationOutput
    {
        $adult = $this->adults->get($input->adultId);
        $invitation = $this->invitations->find($input->invitationId);
        if (!$invitation instanceof Invitation || !$invitation->isFor($adult->email()) && !$invitation->child()->isGuardian($adult->id())) {
            throw InvitationNotFoundException::withId($input->invitationId);
        }
        $this->invitations->remove($invitation);

        return new DeleteInvitationOutput();
    }
}
