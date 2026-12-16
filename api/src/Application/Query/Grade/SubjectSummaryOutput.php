<?php

declare(strict_types=1);

namespace App\Application\Query\Grade;

use App\Domain\Grade\PeriodAverage;
use App\Domain\Grade\SubjectSummary;

final readonly class SubjectSummaryOutput
{
    /**
     * @param list<array{period: int, average: ?float, classAverage: ?float, comparableAverage: ?float, source: ?string}> $periods
     */
    public function __construct(
        public string $subject,
        public array $periods,
        public ?float $yearAverage,
        public ?string $trend,
    ) {
    }

    public static function of(SubjectSummary $summary): self
    {
        return new self(
            $summary->subject->value,
            array_map(static fn (PeriodAverage $average): array => [
                'period' => $average->period,
                'average' => $average->average,
                'classAverage' => $average->classAverage,
                'comparableAverage' => $average->comparableAverage,
                'source' => $average->source?->value,
            ], $summary->periods),
            $summary->yearAverage,
            $summary->trend?->value,
        );
    }
}
