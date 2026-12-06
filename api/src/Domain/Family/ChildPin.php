<?php

declare(strict_types=1);

namespace App\Domain\Family;

use App\Domain\Family\Exception\InvalidPinException;

/**
 * Le code d'un enfant, le même à la maison et à l'école : avec sa carte, il relie un appareil ; sur un appareil qui
 * porte plusieurs enfants, il le déverrouille. Mis sous sa forme normale (sans espaces autour, lettres en minuscules,
 * sans sélecteur de variante des emoji). Seule son empreinte est gardée.
 */
final readonly class ChildPin
{
    /** Les images d'un code `emoji2` ou `emoji3` (oas : PinEmoji), une grille de 5 × 5. */
    public const array EMOJI = ['🐶', '🐱', '🐰', '🐻', '🐼', '🐸', '🦁', '🐷', '🐵', '🐮', '🐔', '🐟', '🦋', '🍎', '🍌', '🍓', '🍉', '⚽', '🚗', '🚲', '🏠', '🌟', '🌈', '🎈', '🚀'];

    private function __construct(
        public string $value,
    ) {
    }

    /**
     * @throws InvalidPinException avec un message en français
     */
    public static function fromString(string $pin, PinKind $kind): self
    {
        if (!mb_check_encoding($pin, 'UTF-8')) {
            throw InvalidPinException::because('Le code contient un caractère invalide.');
        }
        $pin = trim(str_replace("\u{FE0F}", '', $pin));

        return new self(match ($kind) {
            PinKind::Emoji2 => self::emoji($pin, 2),
            PinKind::Emoji3 => self::emoji($pin, 3),
            PinKind::Digits => self::digits($pin),
            PinKind::Mixed => self::mixed($pin),
        });
    }

    private static function emoji(string $pin, int $length): string
    {
        $symbols = [];
        while ('' !== $pin && \count($symbols) <= $length) {
            $symbol = array_find(self::EMOJI, static fn (string $emoji): bool => str_starts_with($pin, $emoji));
            if (null === $symbol) {
                break;
            }
            $symbols[] = $symbol;
            $pin = substr($pin, \strlen($symbol));
        }
        if ('' !== $pin || $length !== \count($symbols)) {
            throw InvalidPinException::because(\sprintf('Le code fait %d images de la liste.', $length));
        }
        if (1 === \count(array_unique($symbols))) {
            throw InvalidPinException::because('Ce code est trop facile à deviner : choisis des images différentes.');
        }

        return implode('', $symbols);
    }

    private static function digits(string $pin): string
    {
        if (1 !== preg_match('/^[0-9]{4,6}\z/', $pin)) {
            throw InvalidPinException::because('Le code fait 4 à 6 chiffres.');
        }
        $steps = array_unique(array_map(
            static fn (int $i): int => ((int) $pin[$i + 1]) - ((int) $pin[$i]),
            range(0, \strlen($pin) - 2),
        ));
        // un seul chiffre répété (0000) ou une suite (1234, 9876)
        if (1 === \count($steps) && \in_array($steps[0], [-1, 0, 1], true)) {
            throw InvalidPinException::because('Ce code est trop facile à deviner.');
        }

        return $pin;
    }

    private static function mixed(string $pin): string
    {
        $pin = strtolower($pin);
        if (1 !== preg_match('/^[a-z0-9]{4,20}\z/', $pin)) {
            throw InvalidPinException::because('Le code fait 4 à 20 lettres et chiffres, sans accents ni espaces.');
        }
        if (1 !== preg_match('/[a-z]/', $pin) || 1 !== preg_match('/[0-9]/', $pin)) {
            throw InvalidPinException::because('Le code mélange des lettres et des chiffres.');
        }

        return $pin;
    }
}
