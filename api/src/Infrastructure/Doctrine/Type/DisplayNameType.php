<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Classroom\DisplayName;

/**
 * DisplayName en colonne texte. Nom à utiliser dans les attributs du domaine : 'display_name'.
 *
 * @extends StringValueType<DisplayName>
 */
final class DisplayNameType extends StringValueType
{
    protected function fromDatabase(string $value): DisplayName
    {
        return DisplayName::fromDatabase($value);
    }
}
