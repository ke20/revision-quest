<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Grades\SetReportAverage;

use App\Application\Bus\CommandBus;
use App\Application\Command\Grade\SetReportAverage\SetReportAverageInput;
use App\Domain\Family\ChildId;
use App\Domain\Grade\Mark;
use App\Infrastructure\Http\Grades\ReportAverageTarget;
use App\Infrastructure\Http\JsonPayload;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * PUT /api/children/{childId}/report-averages/{year}/{period}/{subject} : la moyenne du bulletin d'une matière sur une
 * période.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class SetReportAverageAction
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    #[Route('/children/{childId}/report-averages/{year}/{period}/{subject}', name: 'grades_report_set', requirements: ['childId' => Requirement::UUID_V4], methods: ['PUT'])]
    public function __invoke(ChildId $childId, string $year, string $period, string $subject, #[CurrentUser] AdultUser $user, #[JsonPayload] SetReportAveragePayload $payload): Response
    {
        $target = ReportAverageTarget::of($year, $period, $subject);
        if ($target instanceof JsonResponse) {
            return $target;
        }
        $this->commandBus->dispatch(new SetReportAverageInput(
            $user->id(),
            $childId,
            $target->year,
            $target->period,
            $target->subject,
            Mark::of($payload->value, Mark::TWENTY, 1.0, $payload->classAverage),
        ));

        return new Response(status: 204);
    }
}
