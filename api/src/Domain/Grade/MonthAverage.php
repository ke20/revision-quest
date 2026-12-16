<?php

declare(strict_types=1);

namespace App\Domain\Grade;

/**
 * La moyenne générale d'un mois (GradeBook::overall()), sur 20 : celle des notes du mois et celle depuis le début de
 * l'année scolaire, pour l'enfant et pour la classe.
 */
final readonly class MonthAverage
{
    public function __construct(
        /** Le mois (AAAA-MM). */
        public string $month,
        public ?float $average,
        public ?float $classAverage,
        public ?float $runningAverage,
        public ?float $runningClassAverage,
    ) {
    }
}
