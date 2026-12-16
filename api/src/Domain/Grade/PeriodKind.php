<?php

declare(strict_types=1);

namespace App\Domain\Grade;

/**
 * Le découpage d'une année scolaire : trimestres, semestres, ou l'année entière.
 */
enum PeriodKind: string
{
    /** Longueur de la colonne. */
    public const int MAX_LENGTH = 10;

    case Trimester = 'trimester';
    case Semester = 'semester';
    case None = 'none';

    /**
     * Les dates de fin à donner : une par période (aucune pour l'année entière).
     */
    public function endCount(): int
    {
        return match ($this) {
            self::Trimester => 3,
            self::Semester => 2,
            self::None => 0,
        };
    }

    public function periodCount(): int
    {
        return max(1, $this->endCount());
    }

    /**
     * Les fins par défaut : trimestres au 30 novembre, 15 mars et 30 juin ; semestres au 31 janvier et 30 juin.
     *
     * @return list<Day>
     */
    public function defaultEnds(SchoolYear $year): array
    {
        $next = $year->value + 1;

        return match ($this) {
            self::Trimester => [$year->day($year->value, 11, 30), $year->day($next, 3, 15), $year->day($next, 6, 30)],
            self::Semester => [$year->day($next, 1, 31), $year->day($next, 6, 30)],
            self::None => [],
        };
    }
}
