<?php

declare(strict_types=1);

namespace App\Application\Service;

use App\Application\Query\Grade\GradeBookOutput;
use App\Application\Query\Grade\GradeOutput;
use App\Application\Query\Grade\MonthAverageOutput;
use App\Application\Query\Grade\PeriodsOutput;
use App\Application\Query\Grade\ReportAverageOutput;
use App\Application\Query\Grade\SubjectSummaryOutput;
use App\Domain\Family\ChildId;
use App\Domain\Grade\Day;
use App\Domain\Grade\Grade;
use App\Domain\Grade\GradeBook;
use App\Domain\Grade\GradeRepository;
use App\Domain\Grade\GradingYear;
use App\Domain\Grade\GradingYearRepository;
use App\Domain\Grade\Periods;
use App\Domain\Grade\ReportAverageRepository;
use App\Domain\Grade\SchoolYear;

/**
 * Les notes d'un enfant sur une année scolaire, avec les périodes de l'année et les moyennes calculées (GradeBook) :
 * pour ses parents, pour le jeu et pour l'export. Le contrôle d'accès revient à l'appelant.
 */
final readonly class GradeBookReader
{
    public function __construct(
        private GradeRepository $grades,
        private ReportAverageRepository $reports,
        private GradingYearRepository $gradingYears,
    ) {
    }

    /**
     * Les périodes réglées par un parent, sinon celles par défaut.
     */
    public function periods(ChildId $childId, SchoolYear $year): Periods
    {
        return $this->gradingYears->find($childId, $year)?->periods() ?? Periods::byDefault($year);
    }

    public function read(ChildId $childId, SchoolYear $year): GradeBookOutput
    {
        $gradingYear = $this->gradingYears->find($childId, $year);
        $periods = $gradingYear?->periods() ?? Periods::byDefault($year);
        $grades = GradeBook::sorted($this->grades->findByChildAndYear($childId, $year));
        $reports = $this->reports->findByChildAndYear($childId, $year);

        return new GradeBookOutput(
            $year->value,
            $this->years($childId, withCurrent: true, withPeriods: false),
            PeriodsOutput::of($periods, $gradingYear instanceof GradingYear),
            array_map(static fn (Grade $grade): GradeOutput => GradeOutput::of($grade, $periods), $grades),
            array_map(ReportAverageOutput::of(...), $reports),
            array_map(SubjectSummaryOutput::of(...), GradeBook::summarize($periods, $grades, $reports)),
            array_map(MonthAverageOutput::of(...), GradeBook::overall($year, $grades, Day::today())),
        );
    }

    /**
     * Chaque année scolaire qui a des données, de la plus récente à la plus ancienne (export).
     *
     * @return list<GradeBookOutput>
     */
    public function readAll(ChildId $childId): array
    {
        return array_map(fn (int $year): GradeBookOutput => $this->read($childId, SchoolYear::of($year)), $this->years($childId, withCurrent: false, withPeriods: true));
    }

    /**
     * Les années qui ont des notes ou des moyennes du bulletin, de la plus récente à la plus ancienne. $withCurrent
     * ajoute l'année en cours ; $withPeriods, les années aux périodes réglées (export).
     *
     * @return list<int>
     */
    private function years(ChildId $childId, bool $withCurrent, bool $withPeriods): array
    {
        $years = [...$this->grades->yearsOf($childId), ...$this->reports->yearsOf($childId)];
        if ($withPeriods) {
            array_push($years, ...$this->gradingYears->yearsOf($childId));
        }
        if ($withCurrent) {
            $years[] = SchoolYear::current()->value;
        }
        $years = array_values(array_unique($years));
        rsort($years);

        return $years;
    }
}
