<?php

declare(strict_types=1);

namespace App\Application\Command\Grade\SetGradeYear;

use App\Application\Bus\CommandHandler;
use App\Domain\Family\ChildRepository;
use App\Domain\Grade\Grade;
use App\Domain\Grade\GradingYear;
use App\Domain\Grade\GradingYearRepository;
use App\Domain\Grade\Periods;
use App\Domain\Grade\ReportAverageRepository;

/**
 * Un parent règle les périodes de l'année scolaire en cours ou de la précédente. Un autre découpage efface les
 * moyennes du bulletin de l'année, saisies pour les anciennes périodes.
 */
final readonly class SetGradeYearHandler implements CommandHandler
{
    public function __construct(
        private ChildRepository $children,
        private GradingYearRepository $gradingYears,
        private ReportAverageRepository $reports,
    ) {
    }

    public function __invoke(SetGradeYearInput $input): SetGradeYearOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);
        Grade::assertAvailableFor($child);
        Grade::assertEditableYear($input->year);
        $periods = Periods::of($input->year, $input->kind, $input->ends);
        $gradingYear = $this->gradingYears->find($child->id(), $input->year);
        if ($gradingYear instanceof GradingYear) {
            $kindChanged = $gradingYear->change($periods);
        } else {
            $kindChanged = $periods->kind !== Periods::byDefault($input->year)->kind;
            $this->gradingYears->add(GradingYear::of($child, $input->year, $periods));
        }
        if ($kindChanged) {
            foreach ($this->reports->findByChildAndYear($child->id(), $input->year) as $report) {
                $this->reports->remove($report);
            }
        }

        return new SetGradeYearOutput();
    }
}
