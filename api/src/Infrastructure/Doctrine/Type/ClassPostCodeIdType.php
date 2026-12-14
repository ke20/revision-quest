<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Device\ClassPostCodeId;

/**
 * ClassPostCodeId en colonne UUID. Nom à utiliser dans les attributs du domaine : 'class_post_code_id'.
 */
final class ClassPostCodeIdType extends EntityIdType
{
    protected function fromString(string $value): ClassPostCodeId
    {
        return ClassPostCodeId::fromString($value);
    }
}
