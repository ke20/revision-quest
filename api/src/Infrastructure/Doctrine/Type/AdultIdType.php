<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Account\AdultId;

/**
 * AdultId en colonne UUID. Nom à utiliser dans les attributs du domaine : 'adult_id'.
 */
final class AdultIdType extends EntityIdType
{
    protected function fromString(string $value): AdultId
    {
        return AdultId::fromString($value);
    }
}
