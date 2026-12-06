<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Device\PairingCodeId;

/**
 * PairingCodeId en colonne UUID. Nom à utiliser dans les attributs du domaine : 'pairing_code_id'.
 */
final class PairingCodeIdType extends EntityIdType
{
    protected function fromString(string $value): PairingCodeId
    {
        return PairingCodeId::fromString($value);
    }
}
