<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Account\PersistentLoginId;

/**
 * PersistentLoginId en colonne UUID. Nom à utiliser dans les attributs du domaine : 'persistent_login_id'.
 */
final class PersistentLoginIdType extends EntityIdType
{
    protected function fromString(string $value): PersistentLoginId
    {
        return PersistentLoginId::fromString($value);
    }
}
