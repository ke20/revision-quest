<?php

declare(strict_types=1);

namespace App\Domain\Grade;

/**
 * La moyenne d'une matière sur une période, sur 20 ; null sans note ni moyenne du bulletin. comparableAverage : la
 * moyenne de l'enfant à comparer à classAverage, sur les mêmes devoirs.
 */
final readonly class PeriodAverage
{
    public function __construct(
        public int $period,
        public ?float $average,
        public ?float $classAverage,
        public ?float $comparableAverage,
        public ?AverageSource $source,
    ) {
    }
}
