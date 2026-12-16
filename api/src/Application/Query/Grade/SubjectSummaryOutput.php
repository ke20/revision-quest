<?php

declare(strict_types=1);

namespace App\Application\Query\Grade;

use App\Domain\Grade\SubjectSummary;

final readonly class SubjectSummaryOutput
{
    /**
     * @param list<PeriodAverageOutput> $periods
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
            array_map(PeriodAverageOutput::of(...), $summary->periods),
            $summary->yearAverage,
            $summary->trend?->value,
        );
    }
}
