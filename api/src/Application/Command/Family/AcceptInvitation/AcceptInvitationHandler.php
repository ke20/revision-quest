<?php

declare(strict_types=1);

namespace App\Application\Command\Family\AcceptInvitation;

use App\Application\Bus\CommandHandler;
use App\Application\Bus\EventBus;
use App\Domain\Account\AdultRepository;
use App\Domain\Account\Role;
use App\Domain\Family\Child;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\Event\GuardianJoined;
use App\Domain\Family\Exception\InvitationNotFoundException;
use App\Domain\Family\Exception\TooManyChildrenException;
use App\Domain\Family\Exception\TooManyGuardiansException;
use App\Domain\Family\Invitation;
use App\Domain\Family\InvitationRepository;

/**
 * L'adulte connecté avec l'adresse invitée devient parent de l'enfant ; l'invitation ne sert qu'une fois. Les autres
 * parents sont prévenus après la transaction (GuardianJoined). Déjà parent : l'invitation est seulement retirée.
 */
final readonly class AcceptInvitationHandler implements CommandHandler
{
    public function __construct(
        private AdultRepository $adults,
        private ChildRepository $children,
        private InvitationRepository $invitations,
        private EventBus $events,
    ) {
    }

    public function __invoke(AcceptInvitationInput $input): AcceptInvitationOutput
    {
        $adult = $this->adults->get($input->adultId);
        // un compte enseignant peut recevoir une invitation (son adresse), pas l'accepter
        $adult->requireRole(Role::Parent);
        $invitation = $this->invitations->find($input->invitationId);
        if (!$invitation instanceof Invitation || $invitation->isExpired() || !$invitation->isFor($adult->email())) {
            throw InvitationNotFoundException::withId($input->invitationId);
        }
        $child = $this->children->lock($invitation->child()->id()) ?? throw InvitationNotFoundException::withId($input->invitationId);
        $this->invitations->remove($invitation);
        if ($child->isGuardian($adult->id())) {
            return new AcceptInvitationOutput($child->id());
        }

        if (\count($child->guardians()) >= Child::MAX_GUARDIANS) {
            throw TooManyGuardiansException::of($child->id());
        }
        if ($this->children->countByGuardian($adult->id()) >= Child::MAX_PER_GUARDIAN) {
            throw TooManyChildrenException::of($adult->id());
        }
        $child->addGuardian($adult);
        $this->events->publish(new GuardianJoined($child->id()->value, $adult->id()->value));

        return new AcceptInvitationOutput($child->id());
    }
}
