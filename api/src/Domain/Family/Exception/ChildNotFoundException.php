<?php

declare(strict_types=1);

namespace App\Domain\Family\Exception;

use App\Domain\Family\ChildId;

/**
 * L'enfant n'existe pas, ou l'adulte n'est pas l'un de ses parents (on ne révèle pas qu'il existe).
 */
final class ChildNotFoundException extends \DomainException
{
    public static function withId(ChildId $id): self
    {
        return new self(\sprintf('Child "%s" not found.', $id));
    }
}
