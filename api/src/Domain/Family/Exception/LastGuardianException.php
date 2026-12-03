<?php

declare(strict_types=1);

namespace App\Domain\Family\Exception;

use App\Domain\Family\ChildId;

/**
 * Le seul parent rattaché ne peut pas se retirer : il supprime le profil.
 */
final class LastGuardianException extends \DomainException
{
    public static function of(ChildId $id): self
    {
        return new self(\sprintf('The only guardian of child "%s" cannot leave.', $id));
    }
}
