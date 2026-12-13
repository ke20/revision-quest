<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Family\InvitationId;

/**
 * InvitationId en colonne UUID. Nom à utiliser dans les attributs du domaine : 'invitation_id'.
 */
final class InvitationIdType extends EntityIdType
{
    protected function fromString(string $value): InvitationId
    {
        return InvitationId::fromString($value);
    }
}
