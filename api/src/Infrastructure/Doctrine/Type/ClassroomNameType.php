<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Classroom\ClassroomName;

/**
 * ClassroomName en colonne texte. Nom à utiliser dans les attributs du domaine : 'classroom_name'.
 *
 * @extends StringValueType<ClassroomName>
 */
final class ClassroomNameType extends StringValueType
{
    protected function fromDatabase(string $value): ClassroomName
    {
        return ClassroomName::fromDatabase($value);
    }
}
