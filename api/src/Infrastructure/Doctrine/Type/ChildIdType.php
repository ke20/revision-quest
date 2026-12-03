<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Family\ChildId;

/**
 * ChildId en colonne UUID. Nom à utiliser dans les attributs du domaine : 'child_id'.
 */
final class ChildIdType extends EntityIdType
{
    protected function fromString(string $value): ChildId
    {
        return ChildId::fromString($value);
    }
}
