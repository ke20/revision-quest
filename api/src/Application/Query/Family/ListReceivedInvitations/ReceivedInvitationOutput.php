<?php

declare(strict_types=1);

namespace App\Application\Query\Family\ListReceivedInvitations;

use App\Domain\Family\Invitation;

final readonly class ReceivedInvitationOutput
{
    public function __construct(
        public string $id,
        public string $childId,
        public string $pseudo,
        public string $avatar,
        /** L'adresse du parent qui invite, masquée (Email::hint()). */
        public string $invitedByHint,
        public \DateTimeImmutable $expiresAt,
    ) {
    }

    public static function of(Invitation $invitation): self
    {
        $child = $invitation->child();

        return new self(
            $invitation->id()->value,
            $child->id()->value,
            $child->pseudo()->value,
            $child->avatar()->value,
            $invitation->invitedBy()->email()->hint(),
            $invitation->expiresAt(),
        );
    }
}
