<?php

declare(strict_types=1);

namespace App\Domain\Family;

use App\Domain\Shared\StringValue;

/**
 * Le niveau scolaire d'un enfant : un niveau du catalogue du jeu (packs/levels-subjects.json). Jamais le nom de l'école.
 */
enum Level: string implements StringValue
{
    /** Longueur de la colonne, pour les niveaux à venir. */
    public const int MAX_LENGTH = 20;

    case Cp = 'cp';
    case Ce1 = 'ce1';
    case Ce2 = 'ce2';
    case Cm1 = 'cm1';
    case Cm2 = 'cm2';
    case Sixieme = '6e';
    case Cinquieme = '5e';
    case Quatrieme = '4e';
    case Troisieme = '3e';
    case Seconde = '2nde';
    case Premiere = '1re';
    case Terminale = 'terminale';

    public static function fromString(string $value): self
    {
        return self::tryFrom($value) ?? throw new \InvalidArgumentException('Niveau scolaire inconnu.');
    }

    /**
     * Les notes commencent en 6e : pas de notes à l'école primaire.
     */
    public function hasGrades(): bool
    {
        return !\in_array($this, [self::Cp, self::Ce1, self::Ce2, self::Cm1, self::Cm2], true);
    }
}
