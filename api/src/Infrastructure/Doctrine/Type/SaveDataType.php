<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Sync\SaveData;
use Doctrine\DBAL\Platforms\AbstractPlatform;
use Doctrine\DBAL\Types\Exception\InvalidType;
use Doctrine\DBAL\Types\JsonbType;

/**
 * SaveData en colonne JSONB, écrite et relue en texte JSON, sans passer par un tableau PHP (un objet vide resterait un
 * objet). Nom à utiliser dans les attributs du domaine : 'save_data'.
 */
final class SaveDataType extends JsonbType
{
    public function convertToDatabaseValue(mixed $value, AbstractPlatform $platform): ?string
    {
        if (null === $value || $value instanceof SaveData) {
            return $value?->json;
        }

        throw InvalidType::new($value, self::class, ['null', SaveData::class]);
    }

    public function convertToPHPValue(mixed $value, AbstractPlatform $platform): ?SaveData
    {
        return null === $value ? null : SaveData::fromDatabase(\is_resource($value) ? (string) stream_get_contents($value) : (string) $value);
    }
}
