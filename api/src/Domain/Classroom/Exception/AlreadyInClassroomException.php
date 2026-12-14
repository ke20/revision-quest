<?php

declare(strict_types=1);

namespace App\Domain\Classroom\Exception;

use App\Domain\Classroom\ClassroomId;
use App\Domain\Family\ChildId;

/**
 * L'enfant est déjà rattaché à cette classe.
 */
final class AlreadyInClassroomException extends \DomainException
{
    public static function of(ClassroomId $id, ChildId $childId): self
    {
        return new self(\sprintf('Child "%s" is already in classroom "%s".', $childId, $id));
    }
}
