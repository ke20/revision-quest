<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Classroom\ClassroomId;

/**
 * ClassroomId en colonne UUID. Nom à utiliser dans les attributs du domaine : 'classroom_id'.
 */
final class ClassroomIdType extends EntityIdType
{
    protected function fromString(string $value): ClassroomId
    {
        return ClassroomId::fromString($value);
    }
}
