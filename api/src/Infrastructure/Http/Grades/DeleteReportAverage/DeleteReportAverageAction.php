<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Grades\DeleteReportAverage;

use App\Application\Bus\CommandBus;
use App\Application\Command\Grade\DeleteReportAverage\DeleteReportAverageInput;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\Grades\ReportAverageTarget;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * DELETE /api/children/{childId}/report-averages/{year}/{period}/{subject} : effacer une moyenne du bulletin.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class DeleteReportAverageAction
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    #[Route('/children/{childId}/report-averages/{year}/{period}/{subject}', name: 'grades_report_delete', requirements: ['childId' => Requirement::UUID_V4], methods: ['DELETE'])]
    public function __invoke(ChildId $childId, string $year, string $period, string $subject, #[CurrentUser] AdultUser $user): Response
    {
        $target = ReportAverageTarget::of($year, $period, $subject);
        if ($target instanceof JsonResponse) {
            return $target;
        }
        $this->commandBus->dispatch(new DeleteReportAverageInput($user->id(), $childId, $target->year, $target->period, $target->subject));

        return new Response(status: 204);
    }
}
