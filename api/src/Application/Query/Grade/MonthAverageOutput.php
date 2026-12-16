<?php

declare(strict_types=1);

namespace App\Application\Query\Grade;

use App\Domain\Grade\MonthAverage;

final readonly class MonthAverageOutput
{
    public function __construct(
        public string $month,
        public ?float $average,
        public ?float $classAverage,
        public ?float $comparableAverage,
        public ?float $runningAverage,
        public ?float $runningClassAverage,
        public ?float $runningComparableAverage,
    ) {
    }

    public static function of(MonthAverage $average): self
    {
        return new self(
            $average->month,
            $average->average,
            $average->classAverage,
            $average->comparableAverage,
            $average->runningAverage,
            $average->runningClassAverage,
            $average->runningComparableAverage,
        );
    }
}
