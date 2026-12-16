<?php

declare(strict_types=1);

namespace App\Domain\Grade;

use App\Domain\Shared\StringValue;

/**
 * L'intitulé d'un devoir (« Contrôle sur les fractions »), sans espaces autour ni caractère invisible.
 */
final readonly class GradeLabel implements StringValue, \Stringable
{
    public const int MAX_LENGTH = 60;

    private function __construct(
        public string $value,
    ) {
    }

    public static function fromString(string $value): self
    {
        if (!mb_check_encoding($value, 'UTF-8')) {
            throw new \InvalidArgumentException('L\'intitulé contient un caractère invalide.');
        }
        $value = (string) preg_replace('/^[\s\p{Z}]+|[\s\p{Z}]+$/u', '', \Normalizer::normalize($value) ?: $value);
        if ('' === $value) {
            throw new \InvalidArgumentException('L\'intitulé est vide : envoyez null pour l\'effacer.');
        }
        if (mb_strlen($value) > self::MAX_LENGTH) {
            throw new \InvalidArgumentException(\sprintf('L\'intitulé fait au plus %d caractères.', self::MAX_LENGTH));
        }
        if (1 === preg_match('/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u', $value)) {
            throw new \InvalidArgumentException('L\'intitulé contient un caractère invisible.');
        }

        return new self($value);
    }

    /**
     * Valeur relue en base, sans revalidation.
     *
     * @internal types Doctrine seulement
     */
    public static function fromDatabase(string $value): self
    {
        return new self($value);
    }

    public function __toString(): string
    {
        return $this->value;
    }
}
