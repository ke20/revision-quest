<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Family\Pseudo;

/**
 * Pseudo en colonne texte. Nom à utiliser dans les attributs du domaine : 'pseudo'.
 *
 * @extends StringValueType<Pseudo>
 */
final class PseudoType extends StringValueType
{
    protected function fromDatabase(string $value): Pseudo
    {
        return Pseudo::fromDatabase($value);
    }
}
