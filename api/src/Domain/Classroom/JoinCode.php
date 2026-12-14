<?php

declare(strict_types=1);

namespace App\Domain\Classroom;

use App\Domain\Device\Secret;
use App\Domain\Shared\StringValue;

/**
 * Le code d'une classe, donné aux parents par l'enseignant : 6 caractères faciles à lire (Secret::CODE_ALPHABET).
 * Gardé en clair : il n'ouvre rien à lui seul, il permet seulement à un parent de rattacher son enfant ; l'enseignant
 * le relit et le change s'il circule.
 */
final readonly class JoinCode implements StringValue, \Stringable
{
    public const int LENGTH = 6;

    private function __construct(
        public string $value,
    ) {
    }

    /**
     * Un code tiré au hasard, que $isUsed ne connaît pas encore.
     *
     * @param \Closure(self): bool $isUsed
     */
    public static function generate(\Closure $isUsed): self
    {
        return new self(Secret::unusedCode(self::LENGTH, static fn (string $code): bool => $isUsed(new self($code))));
    }

    /**
     * Un code tel que tapé : majuscules ou minuscules, avec ou sans tiret ou espace au milieu (k7p-2qx).
     */
    public static function fromString(string $value): self
    {
        $code = Secret::normalizeCode($value);
        if (1 !== preg_match('/^['.Secret::CODE_ALPHABET.']{'.self::LENGTH.'}\z/', $code)) {
            throw new \InvalidArgumentException('Le code de la classe fait 6 caractères : lettres et chiffres, sans 0, O, 1 ni I.');
        }

        return new self($code);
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

    public function equals(self $other): bool
    {
        return $this->value === $other->value;
    }

    public function __toString(): string
    {
        return $this->value;
    }
}
