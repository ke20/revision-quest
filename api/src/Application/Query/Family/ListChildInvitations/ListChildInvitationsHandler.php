<?php

declare(strict_types=1);

namespace App\Application\Query\Family\ListChildInvitations;

use App\Application\Bus\QueryHandler;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\InvitationRepository;

/**
 * Les invitations en attente d'un enfant, pour ses parents seulement.
 */
final readonly class ListChildInvitationsHandler implements QueryHandler
{
    public function __construct(
        private ChildRepository $children,
        private InvitationRepository $invitations,
    ) {
    }

    public function __invoke(ListChildInvitationsInput $input): ChildInvitationsOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);

        return new ChildInvitationsOutput(array_map(InvitationOutput::of(...), $this->invitations->findPendingForChild($child->id())));
    }
}
