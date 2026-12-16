<?php

declare(strict_types=1);

namespace App\Domain\Grade;

/**
 * La moyenne d'une matière sur une période, sur 20 ; null sans note ni moyenne du bulletin.
 */
final readonly class PeriodAverage
{
    public function __construct(
        public int $period,
        public ?float $average,
        public ?float $classAverage,
        public ?AverageSource $source,
    ) {
    }
}
