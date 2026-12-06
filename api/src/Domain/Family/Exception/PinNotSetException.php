<?php

declare(strict_types=1);

namespace App\Domain\Family\Exception;

use App\Domain\Family\ChildId;

/**
 * L'enfant n'a pas encore de code : un parent le lui fait choisir.
 */
final class PinNotSetException extends \DomainException
{
    public static function for(ChildId $childId): self
    {
        return new self(\sprintf('Child "%s" has no PIN.', $childId));
    }
}
