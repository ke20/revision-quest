<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Grade\GradeLabel;

/**
 * GradeLabel en colonne texte. Nom à utiliser dans les attributs du domaine : 'grade_label'.
 *
 * @extends StringValueType<GradeLabel>
 */
final class GradeLabelType extends StringValueType
{
    protected function fromDatabase(string $value): GradeLabel
    {
        return GradeLabel::fromDatabase($value);
    }
}
