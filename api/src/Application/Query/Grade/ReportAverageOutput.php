<?php

declare(strict_types=1);

namespace App\Application\Query\Grade;

use App\Domain\Grade\ReportAverage;

final readonly class ReportAverageOutput
{
    public function __construct(
        public string $subject,
        public int $period,
        public float $value,
        public ?float $classAverage,
    ) {
    }

    public static function of(ReportAverage $average): self
    {
        return new self(
            $average->subject()->value,
            $average->period(),
            round($average->value(), 2),
            null === $average->classAverage() ? null : round($average->classAverage(), 2),
        );
    }
}
