<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Device\DeviceId;

/**
 * DeviceId en colonne UUID. Nom à utiliser dans les attributs du domaine : 'device_id'.
 */
final class DeviceIdType extends EntityIdType
{
    protected function fromString(string $value): DeviceId
    {
        return DeviceId::fromString($value);
    }
}
