<?php

declare(strict_types=1);

namespace App\Application\Port;

use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email;

/**
 * Les e-mails des invitations : à l'adresse invitée, puis aux autres parents quand elle est acceptée. Les adresses des
 * parents y sont masquées (Email::hint()).
 */
interface InvitationNotifier
{
    public function invited(Email $to, Pseudo $pseudo, string $invitedByHint, \DateTimeImmutable $expiresAt): void;

    public function guardianJoined(Email $to, Pseudo $pseudo, string $newGuardianHint): void;
}
