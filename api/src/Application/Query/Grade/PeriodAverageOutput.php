<?php

declare(strict_types=1);

namespace App\Application\Query\Grade;

use App\Domain\Grade\PeriodAverage;

/**
 * La moyenne d'une matière sur une période, sur 20. source : grades ou report, null sans note ni moyenne du bulletin.
 */
final readonly class PeriodAverageOutput
{
    public function __construct(
        public int $period,
        public ?float $average,
        public ?float $classAverage,
        public ?float $comparableAverage,
        public ?string $source,
    ) {
    }

    public static function of(PeriodAverage $average): self
    {
        return new self($average->period, $average->average, $average->classAverage, $average->comparableAverage, $average->source?->value);
    }
}
