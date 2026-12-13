<?php

declare(strict_types=1);

namespace App\Application\Query\Family\ListReceivedInvitations;

use App\Application\Bus\QueryHandler;
use App\Domain\Account\AdultRepository;
use App\Domain\Family\InvitationRepository;

/**
 * Les invitations en attente envoyées à l'adresse du compte.
 */
final readonly class ListReceivedInvitationsHandler implements QueryHandler
{
    public function __construct(
        private AdultRepository $adults,
        private InvitationRepository $invitations,
    ) {
    }

    public function __invoke(ListReceivedInvitationsInput $input): ReceivedInvitationsOutput
    {
        $adult = $this->adults->get($input->adultId);

        return new ReceivedInvitationsOutput(array_map(ReceivedInvitationOutput::of(...), $this->invitations->findPendingForEmail($adult->email())));
    }
}
