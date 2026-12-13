<?php

declare(strict_types=1);

namespace App\Domain\Family\Exception;

use App\Domain\Family\Child;
use App\Domain\Family\ChildId;

/**
 * L'enfant a déjà Child::MAX_GUARDIANS parents, invitations en attente comprises.
 */
final class TooManyGuardiansException extends \DomainException
{
    public static function of(ChildId $childId): self
    {
        return new self(\sprintf('Child "%s" already has %d guardians or invitations.', $childId, Child::MAX_GUARDIANS));
    }
}
