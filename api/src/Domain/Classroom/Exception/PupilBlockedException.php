<?php

declare(strict_types=1);

namespace App\Domain\Classroom\Exception;

use App\Domain\Classroom\ClassroomId;
use App\Domain\Family\ChildId;

/**
 * L'élève est bloqué sur les postes de la classe après des codes faux de suite : un nouveau code, choisi avec
 * l'enseignant ou un parent, le débloque.
 */
final class PupilBlockedException extends \DomainException
{
    public static function in(ClassroomId $classroomId, ChildId $childId): self
    {
        return new self(\sprintf('Child "%s" is blocked on the posts of classroom "%s".', $childId, $classroomId));
    }
}
