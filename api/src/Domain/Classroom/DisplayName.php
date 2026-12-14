<?php

declare(strict_types=1);

namespace App\Domain\Classroom;

use App\Domain\Shared\StringValue;

/**
 * Le nom d'un enfant que voit l'enseignant (« Léo B. »), choisi par un parent en rattachant l'enfant, sans espaces
 * autour. Unique dans la classe sans tenir compte de la casse ni des espaces (key()). Le pseudo du jeu reste privé à
 * la famille.
 */
final readonly class DisplayName implements StringValue, \Stringable
{
    public const int MAX_LENGTH = 30;

    /** Longueur de la colonne de key() : la forme de compatibilité peut allonger un caractère (ligature). */
    public const int KEY_MAX_LENGTH = 120;

    /**
     * Séquences emoji valides (drapeaux à tags, keycaps, drapeaux de pays, pictogrammes avec teinte, VS16 et liens ZWJ) :
     * remplacées par un symbole avant de chercher des caractères invisibles.
     */
    private const string EMOJI = '/\x{1F3F4}[\x{E0020}-\x{E007E}]+\x{E007F}|[0-9#*]\x{FE0F}?\x{20E3}|[\x{1F1E6}-\x{1F1FF}]{2}'
        .'|\p{Extended_Pictographic}(?:\x{FE0F}|[\x{1F3FB}-\x{1F3FF}])?(?:\x{200D}\p{Extended_Pictographic}(?:\x{FE0F}|[\x{1F3FB}-\x{1F3FF}])?)*/u';

    /**
     * Hors emoji : contrôle, format (sens d'écriture, largeur nulle), non attribué, ignorable par défaut (liants,
     * sélecteurs de variante, remplissages), séparateurs de ligne, braille vide.
     */
    private const string INVISIBLE = '/[\p{C}\p{DI}\p{Zl}\p{Zp}\x{2800}]/u';

    private function __construct(
        public string $value,
    ) {
    }

    public static function fromString(string $value): self
    {
        if (!mb_check_encoding($value, 'UTF-8')) {
            throw new \InvalidArgumentException('Le nom contient un caractère invalide.');
        }

        $value = (string) preg_replace('/^[\s\p{Z}]+|[\s\p{Z}]+$/u', '', \Normalizer::normalize($value) ?: $value);
        if ('' === $value) {
            throw new \InvalidArgumentException('Le nom est obligatoire.');
        }
        if (mb_strlen($value) > self::MAX_LENGTH) {
            throw new \InvalidArgumentException(\sprintf('Le nom fait au plus %d caractères.', self::MAX_LENGTH));
        }
        // le ZWNJ reste permis entre deux lettres (prénoms persans, indiens)
        $text = (string) preg_replace(['/(?<=\p{L})\x{200C}(?=\p{L})/u', self::EMOJI], ['', '*'], $value);
        if (1 === preg_match(self::INVISIBLE, $text) || 1 !== preg_match('/[\p{L}\p{N}\p{S}\p{P}]/u', $text)) {
            throw new \InvalidArgumentException('Le nom contient un caractère invisible.');
        }
        if (1 === preg_match('/^\p{M}|\p{M}{3}/u', $text)) {
            throw new \InvalidArgumentException('Le nom contient des accents isolés ou empilés.');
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

    /**
     * La forme comparée dans une classe : minuscules, forme de compatibilité, espaces réduits à un seul (« Léo  B. » et
     * « léo b. » sont le même nom).
     */
    public function key(): string
    {
        $folded = \Normalizer::normalize($this->value, \Normalizer::FORM_KC) ?: $this->value;

        return mb_strtolower((string) preg_replace('/[\s\p{Z}]+/u', ' ', $folded));
    }

    public function __toString(): string
    {
        return $this->value;
    }
}
