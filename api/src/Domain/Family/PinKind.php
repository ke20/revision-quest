<?php

declare(strict_types=1);

namespace App\Domain\Family;

/**
 * Le type du code d'un enfant, selon son niveau quand il le choisit avec un parent : 2 images au CP, 3 au CE1, des
 * chiffres du CE2 au CM2, des lettres et des chiffres ensuite. Il reste celui du code choisi quand l'enfant change de
 * niveau.
 */
enum PinKind: string
{
    /** Longueur de la colonne. */
    public const int MAX_LENGTH = 10;

    case Emoji2 = 'emoji2';
    case Emoji3 = 'emoji3';
    case Digits = 'digits';
    case Mixed = 'mixed';

    public static function forLevel(Level $level): self
    {
        return match ($level) {
            Level::Cp => self::Emoji2,
            Level::Ce1 => self::Emoji3,
            Level::Ce2, Level::Cm1, Level::Cm2 => self::Digits,
            default => self::Mixed,
        };
    }
}
