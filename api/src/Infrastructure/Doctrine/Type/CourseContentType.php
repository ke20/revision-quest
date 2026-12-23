<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Course\CourseContent;
use Doctrine\DBAL\Platforms\AbstractPlatform;
use Doctrine\DBAL\Types\Exception\InvalidType;
use Doctrine\DBAL\Types\JsonbType;

/**
 * CourseContent en colonne JSONB, écrit et relu en texte JSON, sans passer par un tableau PHP (un objet vide resterait
 * un objet). Nom à utiliser dans les attributs du domaine : 'course_content'.
 */
final class CourseContentType extends JsonbType
{
    public function convertToDatabaseValue(mixed $value, AbstractPlatform $platform): ?string
    {
        if (null === $value || $value instanceof CourseContent) {
            return $value?->json;
        }

        throw InvalidType::new($value, self::class, ['null', CourseContent::class]);
    }

    public function convertToPHPValue(mixed $value, AbstractPlatform $platform): ?CourseContent
    {
        return null === $value ? null : CourseContent::fromDatabase(\is_resource($value) ? (string) stream_get_contents($value) : (string) $value);
    }
}
