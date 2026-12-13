<?php

declare(strict_types=1);

namespace App\Domain\Family\Exception;

use App\Domain\Family\ChildId;

/**
 * L'adresse invitée est déjà celle d'un parent de l'enfant.
 */
final class AlreadyGuardianException extends \DomainException
{
    public static function of(ChildId $childId): self
    {
        return new self(\sprintf('This address is already a guardian of child "%s".', $childId));
    }
}
