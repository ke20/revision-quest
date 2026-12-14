<?php

declare(strict_types=1);

namespace App\Application\Command\Family\InviteGuardian;

use App\Application\Bus\CommandHandler;
use App\Application\Bus\EventBus;
use App\Domain\Account\AdultRepository;
use App\Domain\Family\Child;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\Event\GuardianInvited;
use App\Domain\Family\Exception\AlreadyGuardianException;
use App\Domain\Family\Exception\TooManyGuardiansException;
use App\Domain\Family\Invitation;
use App\Domain\Family\InvitationRepository;

/**
 * Un parent invite une adresse à suivre l'enfant ; l'e-mail part après la transaction (GuardianInvited). Une adresse
 * déjà invitée : l'invitation est renouvelée. Au plus Child::MAX_GUARDIANS parents, invitations en attente comprises.
 */
final readonly class InviteGuardianHandler implements CommandHandler
{
    public function __construct(
        private AdultRepository $adults,
        private ChildRepository $children,
        private InvitationRepository $invitations,
        private EventBus $events,
    ) {
    }

    public function __invoke(InviteGuardianInput $input): InviteGuardianOutput
    {
        $child = $this->children->lockForGuardian($input->childId, $input->adultId);
        $adult = $this->adults->get($input->adultId);
        foreach ($child->guardians() as $guardian) {
            if ($guardian->adult()->email()->equals($input->email)) {
                throw AlreadyGuardianException::of($child->id());
            }
        }

        $invitation = $this->invitations->findForChild($child->id(), $input->email);
        // une invitation échue ne compte plus : la renouveler en ajoute une
        if (!$invitation instanceof Invitation || $invitation->isExpired()) {
            $pending = \count($this->invitations->findPendingForChild($child->id()));
            if (\count($child->guardians()) + $pending >= Child::MAX_GUARDIANS) {
                throw TooManyGuardiansException::of($child->id());
            }
        }
        if ($invitation instanceof Invitation) {
            $invitation->renew($adult);
        } else {
            $invitation = Invitation::send($child, $input->email, $adult);
            $this->invitations->add($invitation);
        }
        $this->events->publish(new GuardianInvited($invitation->id()->value));

        return new InviteGuardianOutput($invitation->id());
    }
}
