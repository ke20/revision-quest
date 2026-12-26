<?php

declare(strict_types=1);

namespace App\Domain\Account\Exception;

use App\Domain\Account\AdultId;

/**
 * Le compte suit déjà un enfant, a déjà une classe ou a écrit un chapitre : son rôle est fixé.
 */
final class RoleLockedException extends \DomainException
{
    public static function of(AdultId $adultId): self
    {
        return new self(\sprintf('Adult "%s" already follows a child or has a classroom: its role is fixed.', $adultId));
    }
}
