<?php

declare(strict_types=1);

namespace App\Domain\Grade;

/**
 * Les calculs sur les notes d'une année scolaire, toutes ramenées sur 20 et pondérées par leur coefficient :
 * - moyenne d'une période : celle du bulletin si le parent l'a saisie, sinon celle des notes de la période ;
 * - moyenne de classe d'une période : celle du bulletin s'il y en a un, sinon celle des moyennes de classe des
 *   devoirs qui en ont une ;
 * - moyenne de l'année : celle des moyennes des périodes qui en ont une ;
 * - tendance : la moyenne des TREND_WINDOW dernières notes comparée à celle des TREND_WINDOW notes d'avant (ou moins),
 *   en hausse ou en baisse à partir de TREND_THRESHOLD point d'écart ; rien avant TREND_WINDOW + 1 notes.
 * - moyenne générale d'un mois (overall) : la moyenne des moyennes des matières, sans coefficient entre matières,
 *   chaque matière pondérée par les coefficients de ses notes ; celle des notes du mois, et celle depuis le début de
 *   l'année scolaire jusqu'à la fin du mois. Notes des devoirs seulement : les moyennes du bulletin n'y entrent pas.
 *   Pour la classe, les moyennes de classe des devoirs ; une matière sans aucune ne compte pas.
 * - moyenne comparable (d'une période ou d'un mois) : celle de l'enfant calculée sur les seuls devoirs qui ont une
 *   moyenne de classe, pour que la comparaison avec la classe porte sur les mêmes devoirs ; pour un bulletin, sa
 *   moyenne s'il a une moyenne de classe.
 * Les moyennes rendues sont arrondies à 2 décimales.
 */
final class GradeBook
{
    public const int TREND_WINDOW = 3;
    public const float TREND_THRESHOLD = 1.0;

    /**
     * Les matières qui ont une note ou une moyenne du bulletin, dans l'ordre de GradeSubject.
     *
     * @param list<Grade> $grades les notes de l'année
     * @param list<ReportAverage> $reports les moyennes du bulletin de l'année
     *
     * @return list<SubjectSummary>
     */
    public static function summarize(Periods $periods, array $grades, array $reports): array
    {
        $summaries = [];
        foreach (GradeSubject::cases() as $subject) {
            $subjectGrades = self::sorted(array_values(array_filter($grades, static fn (Grade $grade): bool => $grade->subject() === $subject)));
            $subjectReports = array_values(array_filter($reports, static fn (ReportAverage $report): bool => $report->subject() === $subject));
            if ([] === $subjectGrades && [] === $subjectReports) {
                continue;
            }
            $summaries[] = self::summary($subject, $periods, $subjectGrades, $subjectReports);
        }

        return $summaries;
    }

    /**
     * La moyenne générale de chaque mois de l'année scolaire, de septembre au mois de la dernière note, ou au mois
     * d'aujourd'hui s'il est plus tard dans l'année ; rien sans note.
     *
     * @param list<Grade> $grades les notes de l'année
     *
     * @return list<MonthAverage>
     */
    public static function overall(SchoolYear $year, array $grades, Day $today): array
    {
        if ([] === $grades) {
            return [];
        }
        $monthOf = static fn (Day $day): string => substr($day->value, 0, 7);
        $last = max(array_map(static fn (Grade $grade): string => $monthOf($grade->day()), $grades));
        if ($year->contains($today)) {
            $last = max($last, $monthOf($today));
        }
        $months = [];
        $month = $year->first()->toDate();
        while ($month->format('Y-m') <= $last) {
            $key = $month->format('Y-m');
            $inMonth = array_values(array_filter($grades, static fn (Grade $grade): bool => $monthOf($grade->day()) === $key));
            $sinceStart = array_values(array_filter($grades, static fn (Grade $grade): bool => $monthOf($grade->day()) <= $key));
            $months[] = new MonthAverage(
                $key,
                self::general($inMonth, false),
                self::general($inMonth, true),
                self::general(self::withClassAverage($inMonth), false),
                self::general($sinceStart, false),
                self::general($sinceStart, true),
                self::general(self::withClassAverage($sinceStart), false),
            );
            $month = $month->modify('first day of next month');
        }

        return $months;
    }

    /**
     * Les notes de la plus ancienne à la plus récente (même jour : par ordre de saisie).
     *
     * @param list<Grade> $grades
     *
     * @return list<Grade>
     */
    public static function sorted(array $grades): array
    {
        usort($grades, static fn (Grade $a, Grade $b): int => [$a->day()->value, $a->createdAt(), $a->id()->value] <=> [$b->day()->value, $b->createdAt(), $b->id()->value]);

        return $grades;
    }

    /**
     * @param list<Grade> $grades les notes d'une matière, de la plus ancienne à la plus récente
     */
    public static function trend(array $grades): ?Trend
    {
        $count = \count($grades);
        if ($count <= self::TREND_WINDOW) {
            return null;
        }
        $last = \array_slice($grades, -self::TREND_WINDOW);
        $start = max(0, $count - 2 * self::TREND_WINDOW);
        $before = \array_slice($grades, $start, $count - self::TREND_WINDOW - $start);
        $gap = round((self::average($last) ?? 0.0) - (self::average($before) ?? 0.0), 2);

        return match (true) {
            $gap >= self::TREND_THRESHOLD => Trend::Up,
            $gap <= -self::TREND_THRESHOLD => Trend::Down,
            default => Trend::Stable,
        };
    }

    /**
     * La moyenne des notes sur 20, pondérée par leur coefficient ; null sans note.
     *
     * @param list<Grade> $grades
     */
    public static function average(array $grades): ?float
    {
        return self::weighted(array_map(static fn (Grade $grade): array => [$grade->mark()->onTwenty(), $grade->mark()->coefficient], $grades));
    }

    /**
     * @param list<Grade> $grades
     * @param list<ReportAverage> $reports
     */
    private static function summary(GradeSubject $subject, Periods $periods, array $grades, array $reports): SubjectSummary
    {
        $averages = [];
        for ($period = 1; $period <= $periods->count(); ++$period) {
            $periodGrades = array_values(array_filter($grades, static fn (Grade $grade): bool => $periods->periodOf($grade->day()) === $period));
            $report = array_values(array_filter($reports, static fn (ReportAverage $report): bool => $report->period() === $period))[0] ?? null;
            $averages[] = $report instanceof ReportAverage
                ? new PeriodAverage(
                    $period,
                    round($report->value(), 2),
                    self::rounded($report->classAverage()),
                    null === $report->classAverage() ? null : round($report->value(), 2),
                    AverageSource::Report,
                )
                : self::fromGrades($period, $periodGrades);
        }
        $known = array_values(array_filter(array_map(static fn (PeriodAverage $average): ?float => $average->average, $averages), static fn (?float $average): bool => null !== $average));

        return new SubjectSummary(
            $subject,
            $averages,
            [] === $known ? null : round(array_sum($known) / \count($known), 2),
            self::trend($grades),
        );
    }

    /**
     * @param list<Grade> $grades
     */
    private static function fromGrades(int $period, array $grades): PeriodAverage
    {
        if ([] === $grades) {
            return new PeriodAverage($period, null, null, null, null);
        }
        $compared = self::withClassAverage($grades);
        $classAverages = array_map(static fn (Grade $grade): array => [(float) $grade->mark()->classAverageOnTwenty(), $grade->mark()->coefficient], $compared);

        return new PeriodAverage(
            $period,
            self::rounded(self::average($grades)),
            self::rounded(self::weighted($classAverages)),
            self::rounded(self::average($compared)),
            AverageSource::Grades,
        );
    }

    /**
     * Les notes qui ont une moyenne de classe.
     *
     * @param list<Grade> $grades
     *
     * @return list<Grade>
     */
    private static function withClassAverage(array $grades): array
    {
        return array_values(array_filter($grades, static fn (Grade $grade): bool => null !== $grade->mark()->classAverageOnTwenty()));
    }

    /**
     * La moyenne des moyennes des matières (sans coefficient entre matières), arrondie ; null sans aucune. $class :
     * celle des moyennes de classe des devoirs.
     *
     * @param list<Grade> $grades
     */
    private static function general(array $grades, bool $class): ?float
    {
        /** @var array<string, list<array{float, float}>> $bySubject */
        $bySubject = [];
        foreach ($grades as $grade) {
            $value = $class ? $grade->mark()->classAverageOnTwenty() : $grade->mark()->onTwenty();
            if (null !== $value) {
                $bySubject[$grade->subject()->value][] = [$value, $grade->mark()->coefficient];
            }
        }
        $averages = array_values(array_filter(array_map(self::weighted(...), $bySubject), static fn (?float $average): bool => null !== $average));

        return [] === $averages ? null : round(array_sum($averages) / \count($averages), 2);
    }

    /**
     * @param list<array{float, float}> $values [valeur, coefficient]
     */
    private static function weighted(array $values): ?float
    {
        $sum = 0.0;
        $weights = 0.0;
        foreach ($values as [$value, $weight]) {
            $sum += $value * $weight;
            $weights += $weight;
        }

        return $weights > 0 ? $sum / $weights : null;
    }

    private static function rounded(?float $value): ?float
    {
        return null === $value ? null : round($value, 2);
    }
}
