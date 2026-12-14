<?php

declare(strict_types=1);

namespace App\Domain\Classroom;

use App\Domain\Shared\StringValue;

/**
 * Une matière : une matière du catalogue du jeu (packs/levels-subjects.json), comme dans le chemin d'un chapitre
 * (`<niveau>/<matiere>/<cours>`).
 */
enum Subject: string implements StringValue
{
    case Anglais = 'anglais';
    case Espagnol = 'espagnol';
    case Francais = 'francais';
    case Maths = 'maths';
    case Histoire = 'histoire';
    case Geographie = 'geographie';
    case Emc = 'emc';
    case Sciences = 'sciences';
    case PhysiqueChimie = 'physique-chimie';
    case Technologie = 'technologie';
    case Svt = 'svt';

    public static function fromString(string $value): self
    {
        return self::tryFrom($value) ?? throw new \InvalidArgumentException('Matière inconnue.');
    }

    /**
     * Le nom montré, comme dans le jeu.
     */
    public function label(): string
    {
        return match ($this) {
            self::Anglais => 'Anglais',
            self::Espagnol => 'Espagnol',
            self::Francais => 'Français',
            self::Maths => 'Maths',
            self::Histoire => 'Histoire',
            self::Geographie => 'Géographie',
            self::Emc => 'EMC',
            self::Sciences => 'Sciences',
            self::PhysiqueChimie => 'Physique-chimie',
            self::Technologie => 'Technologie',
            self::Svt => 'SVT',
        };
    }
}
