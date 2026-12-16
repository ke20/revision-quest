<?php

declare(strict_types=1);

namespace App\Application\Command\Grade\DeleteReportAverage;

use App\Application\Bus\CommandHandler;
use App\Domain\Family\ChildRepository;
use App\Domain\Grade\Grade;
use App\Domain\Grade\ReportAverage;
use App\Domain\Grade\ReportAverageRepository;

/**
 * Un parent efface la moyenne du bulletin d'une matière sur une période : la moyenne calculée revient. Pas de
 * moyenne saisie : rien ne change. À tout niveau (les moyennes d'un enfant passé avant la 6e restent supprimables),
 * pour l'année scolaire en cours ou la précédente.
 */
final readonly class DeleteReportAverageHandler implements CommandHandler
{
    public function __construct(
        private ChildRepository $children,
        private ReportAverageRepository $reports,
    ) {
    }

    public function __invoke(DeleteReportAverageInput $input): DeleteReportAverageOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);
        Grade::assertEditableYear($input->year);
        $report = $this->reports->find($child->id(), $input->year, $input->period, $input->subject);
        if ($report instanceof ReportAverage) {
            $this->reports->remove($report);
        }

        return new DeleteReportAverageOutput();
    }
}
