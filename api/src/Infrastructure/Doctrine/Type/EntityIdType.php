<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Shared\EntityId;
use Doctrine\DBAL\Platforms\AbstractPlatform;
use Doctrine\DBAL\Types\GuidType;

/**
 * Un id d'entité en colonne UUID (PostgreSQL). Chaque classe d'id a son type, nommé dans les attributs du domaine.
 */
abstract class EntityIdType extends GuidType
{
    public function convertToPHPValue(mixed $value, AbstractPlatform $platform): ?EntityId
    {
        return null === $value ? null : $this->fromString((string) $value);
    }

    public function convertToDatabaseValue(mixed $value, AbstractPlatform $platform): ?string
    {
        return $value instanceof EntityId ? $value->value : (null === $value ? null : (string) $value);
    }

    abstract protected function fromString(string $value): EntityId;
}
