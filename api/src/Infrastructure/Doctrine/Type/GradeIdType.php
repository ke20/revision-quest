<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Grade\GradeId;

/**
 * GradeId en colonne UUID. Nom à utiliser dans les attributs du domaine : 'grade_id'.
 */
final class GradeIdType extends EntityIdType
{
    protected function fromString(string $value): GradeId
    {
        return GradeId::fromString($value);
    }
}
