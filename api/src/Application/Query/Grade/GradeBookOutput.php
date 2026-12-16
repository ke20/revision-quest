<?php

declare(strict_types=1);

namespace App\Application\Query\Grade;

use App\Application\Bus\Output;

/**
 * Les notes d'un enfant sur une année scolaire, et ce qui en est calculé.
 */
final readonly class GradeBookOutput implements Output
{
    /**
     * @param list<int> $years les années qui ont des données, plus l'année en cours, de la plus récente à la plus ancienne
     * @param list<GradeOutput> $grades de la plus ancienne à la plus récente
     * @param list<ReportAverageOutput> $reportAverages
     * @param list<SubjectSummaryOutput> $subjects dans l'ordre du catalogue
     * @param list<MonthAverageOutput> $overall la moyenne générale de chaque mois, depuis septembre
     */
    public function __construct(
        public int $year,
        public array $years,
        public PeriodsOutput $periods,
        public array $grades,
        public array $reportAverages,
        public array $subjects,
        public array $overall,
    ) {
    }
}
