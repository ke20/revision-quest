<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Family\Avatar;

/**
 * Avatar en colonne texte. Nom à utiliser dans les attributs du domaine : 'avatar'.
 *
 * @extends StringValueType<Avatar>
 */
final class AvatarType extends StringValueType
{
    protected function fromDatabase(string $value): Avatar
    {
        return Avatar::fromDatabase($value);
    }
}
