<?php

declare(strict_types=1);

namespace App\Domain\Grade;

/**
 * La moyenne générale d'un mois (GradeBook::overall()), sur 20 : celle des notes du mois et celle depuis le début de
 * l'année scolaire, pour l'enfant et pour la classe. Les moyennes « comparable » sont celles de l'enfant sur les seuls
 * devoirs qui ont une moyenne de classe, à comparer aux moyennes de la classe.
 */
final readonly class MonthAverage
{
    public function __construct(
        /** Le mois (AAAA-MM). */
        public string $month,
        public ?float $average,
        public ?float $classAverage,
        public ?float $comparableAverage,
        public ?float $runningAverage,
        public ?float $runningClassAverage,
        public ?float $runningComparableAverage,
    ) {
    }
}
