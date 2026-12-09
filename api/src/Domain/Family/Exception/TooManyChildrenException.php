<?php

declare(strict_types=1);

namespace App\Domain\Family\Exception;

use App\Domain\Account\AdultId;
use App\Domain\Family\Child;

/**
 * Un adulte suit déjà Child::MAX_PER_GUARDIAN enfants.
 */
final class TooManyChildrenException extends \DomainException
{
    public static function of(AdultId $adultId): self
    {
        return new self(\sprintf('Adult "%s" already follows %d children.', $adultId, Child::MAX_PER_GUARDIAN));
    }
}
