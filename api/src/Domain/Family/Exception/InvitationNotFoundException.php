<?php

declare(strict_types=1);

namespace App\Domain\Family\Exception;

use App\Domain\Family\InvitationId;

/**
 * L'invitation n'existe pas, est échue, ou ne concerne pas cet adulte (ni invité, ni parent de l'enfant).
 */
final class InvitationNotFoundException extends \DomainException
{
    public static function withId(InvitationId $id): self
    {
        return new self(\sprintf('Invitation "%s" not found.', $id));
    }
}
