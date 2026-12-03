<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use Doctrine\DBAL\Platforms\AbstractPlatform;
use Doctrine\DBAL\Types\Exception\InvalidType;
use Doctrine\DBAL\Types\StringType;

/**
 * Un objet valeur en colonne texte : écrit par sa valeur, relu par fromDatabase() (sans revalider).
 *
 * @template T of \Stringable
 */
abstract class StringValueType extends StringType
{
    /**
     * @return T|null
     */
    final public function convertToPHPValue(mixed $value, AbstractPlatform $platform): ?\Stringable
    {
        return null === $value ? null : $this->fromDatabase((string) $value);
    }

    final public function convertToDatabaseValue(mixed $value, AbstractPlatform $platform): ?string
    {
        if (null === $value || \is_string($value) || $value instanceof \Stringable) {
            return null === $value ? null : (string) $value;
        }

        throw InvalidType::new($value, static::class, ['null', 'string', \Stringable::class]);
    }

    /**
     * @return T
     */
    abstract protected function fromDatabase(string $value): \Stringable;
}
