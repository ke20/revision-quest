<?php

declare(strict_types=1);

namespace App\Domain\Grade;

use App\Domain\Shared\StringValue;

/**
 * Une matière du bulletin : une matière du catalogue du jeu (`subjects` de packs/levels-subjects.json), ou une matière
 * du bulletin sans chapitre dans le jeu (`gradeSubjects` du même fichier). Les cas suivent l'ordre du fichier.
 * L'histoire, la géographie et l'EMC, séparées dans le catalogue, se notent ensemble (`covers` dans le fichier).
 */
enum GradeSubject: string implements StringValue
{
    /** Longueur de la colonne. */
    public const int MAX_LENGTH = 30;

    case Anglais = 'anglais';
    case Espagnol = 'espagnol';
    case Francais = 'francais';
    case Maths = 'maths';
    case Sciences = 'sciences';
    case PhysiqueChimie = 'physique-chimie';
    case Technologie = 'technologie';
    case Svt = 'svt';
    case HistoireGeographieEmc = 'histoire-geographie-emc';
    case Eps = 'eps';
    case ArtsPlastiques = 'arts-plastiques';
    case EducationMusicale = 'education-musicale';
    case Allemand = 'allemand';
    case Italien = 'italien';
    case Latin = 'latin';
    case Grec = 'grec';

    public static function fromString(string $value): self
    {
        return self::tryFrom($value) ?? throw new \InvalidArgumentException('Matière inconnue.');
    }
}
