<?php

declare(strict_types=1);

namespace App\Application\Query\Family\ListChildInvitations;

use App\Domain\Family\Invitation;

final readonly class InvitationOutput
{
    public function __construct(
        public string $id,
        /** L'adresse invitée, masquée (Email::hint()). */
        public string $emailHint,
        public string $invitedBy,
        public \DateTimeImmutable $createdAt,
        public \DateTimeImmutable $expiresAt,
    ) {
    }

    public static function of(Invitation $invitation): self
    {
        return new self(
            $invitation->id()->value,
            $invitation->email()->hint(),
            $invitation->invitedBy()->id()->value,
            $invitation->createdAt(),
            $invitation->expiresAt(),
        );
    }
}
