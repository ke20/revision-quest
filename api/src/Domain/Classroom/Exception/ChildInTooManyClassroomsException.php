<?php

declare(strict_types=1);

namespace App\Domain\Classroom\Exception;

use App\Domain\Classroom\Classroom;
use App\Domain\Family\ChildId;

/**
 * L'enfant est déjà rattaché à Classroom::MAX_PER_CHILD classes.
 */
final class ChildInTooManyClassroomsException extends \DomainException
{
    public static function of(ChildId $childId): self
    {
        return new self(\sprintf('Child "%s" is already in %d classrooms.', $childId, Classroom::MAX_PER_CHILD));
    }
}
