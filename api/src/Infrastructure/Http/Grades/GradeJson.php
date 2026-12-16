<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Grades;

use App\Application\Query\Grade\GradeBookOutput;
use App\Application\Query\Grade\GradeOutput;
use App\Application\Query\Grade\MonthAverageOutput;
use App\Application\Query\Grade\PeriodAverageOutput;
use App\Application\Query\Grade\ReportAverageOutput;
use App\Application\Query\Grade\SubjectSummaryOutput;

/**
 * Les notes en JSON (schémas Grade, ReportAverage, SubjectSummary et GradeBook du contrat).
 */
final class GradeJson
{
    /**
     * @return array<string, mixed>
     */
    public static function book(GradeBookOutput $book): array
    {
        return [
            'year' => $book->year,
            'years' => $book->years,
            'periods' => [
                'kind' => $book->periods->kind,
                'ends' => $book->periods->ends,
                'custom' => $book->periods->custom,
            ],
            'grades' => array_map(self::grade(...), $book->grades),
            'reportAverages' => array_map(self::reportAverage(...), $book->reportAverages),
            'subjects' => array_map(self::subject(...), $book->subjects),
            'overall' => array_map(static fn (MonthAverageOutput $month): array => [
                'month' => $month->month,
                'average' => $month->average,
                'classAverage' => $month->classAverage,
                'comparableAverage' => $month->comparableAverage,
                'runningAverage' => $month->runningAverage,
                'runningClassAverage' => $month->runningClassAverage,
                'runningComparableAverage' => $month->runningComparableAverage,
            ], $book->overall),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function grade(GradeOutput $grade): array
    {
        return [
            'id' => $grade->id,
            'subject' => $grade->subject,
            'date' => $grade->date,
            'value' => $grade->value,
            'outOf' => $grade->outOf,
            'coefficient' => $grade->coefficient,
            'classAverage' => $grade->classAverage,
            'label' => $grade->label,
            'period' => $grade->period,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function reportAverage(ReportAverageOutput $average): array
    {
        return [
            'subject' => $average->subject,
            'period' => $average->period,
            'value' => $average->value,
            'classAverage' => $average->classAverage,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function subject(SubjectSummaryOutput $summary): array
    {
        return [
            'subject' => $summary->subject,
            'periods' => array_map(static fn (PeriodAverageOutput $average): array => [
                'period' => $average->period,
                'average' => $average->average,
                'classAverage' => $average->classAverage,
                'comparableAverage' => $average->comparableAverage,
                'source' => $average->source,
            ], $summary->periods),
            'yearAverage' => $summary->yearAverage,
            'trend' => $summary->trend,
        ];
    }
}
