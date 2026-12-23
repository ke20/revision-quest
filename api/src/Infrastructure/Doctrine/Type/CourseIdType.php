<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Course\CourseId;

/**
 * CourseId en colonne UUID. Nom à utiliser dans les attributs du domaine : 'course_id'.
 */
final class CourseIdType extends EntityIdType
{
    protected function fromString(string $value): CourseId
    {
        return CourseId::fromString($value);
    }
}
