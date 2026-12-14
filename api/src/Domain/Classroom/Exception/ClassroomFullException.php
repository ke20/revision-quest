<?php

declare(strict_types=1);

namespace App\Domain\Classroom\Exception;

use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomId;

/**
 * La classe a déjà Classroom::MAX_CHILDREN élèves.
 */
final class ClassroomFullException extends \DomainException
{
    public static function of(ClassroomId $id): self
    {
        return new self(\sprintf('Classroom "%s" already has %d children.', $id, Classroom::MAX_CHILDREN));
    }
}
