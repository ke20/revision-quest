<?php

declare(strict_types=1);

namespace App\Application\Command\Grade\SetReportAverage;

use App\Application\Bus\CommandHandler;
use App\Application\Service\GradeBookReader;
use App\Domain\Family\ChildRepository;
use App\Domain\Grade\Exception\InvalidGradeException;
use App\Domain\Grade\Grade;
use App\Domain\Grade\ReportAverage;
use App\Domain\Grade\ReportAverageRepository;

/**
 * Un parent recopie la moyenne du bulletin d'une matière sur une période de l'année en cours ou de la précédente (une
 * période de l'année, selon ses périodes) ; elle remplace la précédente.
 */
final readonly class SetReportAverageHandler implements CommandHandler
{
    public function __construct(
        private ChildRepository $children,
        private ReportAverageRepository $reports,
        private GradeBookReader $reader,
    ) {
    }

    public function __invoke(SetReportAverageInput $input): SetReportAverageOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);
        Grade::assertAvailableFor($child);
        Grade::assertEditableYear($input->year);
        $count = $this->reader->periods($child->id(), $input->year)->count();
        if ($input->period < 1 || $input->period > $count) {
            throw InvalidGradeException::field('period', \sprintf('Cette année a %d période(s).', $count));
        }
        $report = $this->reports->find($child->id(), $input->year, $input->period, $input->subject);
        if ($report instanceof ReportAverage) {
            $report->change($input->mark);
        } else {
            $this->reports->add(ReportAverage::record($child, $input->year, $input->period, $input->subject, $input->mark));
        }

        return new SetReportAverageOutput();
    }
}
