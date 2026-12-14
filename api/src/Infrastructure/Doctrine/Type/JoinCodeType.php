<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Classroom\JoinCode;

/**
 * JoinCode en colonne texte. Nom à utiliser dans les attributs du domaine : 'join_code'.
 *
 * @extends StringValueType<JoinCode>
 */
final class JoinCodeType extends StringValueType
{
    protected function fromDatabase(string $value): JoinCode
    {
        return JoinCode::fromDatabase($value);
    }
}
