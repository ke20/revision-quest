<?php

declare(strict_types=1);

namespace App\Domain\Grade;

/**
 * Une matière sur une année scolaire : la moyenne de chaque période, celle de l'année et la tendance des notes.
 */
final readonly class SubjectSummary
{
    /**
     * @param list<PeriodAverage> $periods chaque période de l'année, dans l'ordre
     */
    public function __construct(
        public GradeSubject $subject,
        public array $periods,
        public ?float $yearAverage,
        public ?Trend $trend,
    ) {
    }
}
