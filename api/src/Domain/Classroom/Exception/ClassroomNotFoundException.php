<?php

declare(strict_types=1);

namespace App\Domain\Classroom\Exception;

use App\Domain\Classroom\ClassroomId;
use App\Domain\Family\ChildId;

/**
 * La classe n'existe pas, n'est pas une classe de cet adulte, ou l'enfant n'y est pas rattaché ; ou aucune classe n'a
 * ce code. On ne révèle pas qu'elle existe.
 */
final class ClassroomNotFoundException extends \DomainException
{
    public static function withId(ClassroomId $id): self
    {
        return new self(\sprintf('Classroom "%s" not found.', $id));
    }

    public static function withCode(): self
    {
        return new self('No classroom with this join code.');
    }

    public static function forChild(ClassroomId $id, ChildId $childId): self
    {
        return new self(\sprintf('Child "%s" is not in classroom "%s".', $childId, $id));
    }
}
