<?php

declare(strict_types=1);

namespace App\Domain\Family;

use App\Domain\Shared\StringValue;

/**
 * L'avatar d'un enfant : un emoji de la liste du jeu (ALLOWED_AVATARS, js/core/engine/constants.js). Pas de photo.
 */
final readonly class Avatar implements StringValue, \Stringable
{
    public const int MAX_LENGTH = 16;

    public const array ALL = ['🦊', '🐼', '🐯', '🦄', '🐸', '🐙', '🦖', '🐨', '🐱', '🐶', '🚀', '⚽', '🙂'];

    private function __construct(
        public string $value,
    ) {
    }

    public static function fromString(string $value): self
    {
        if (!\in_array($value, self::ALL, true)) {
            throw new \InvalidArgumentException('Avatar inconnu.');
        }

        return new self($value);
    }

    /**
     * Valeur relue en base, sans revalidation (règle changée depuis, retour arrière).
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
