<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Grades\SetGradeYear;

use App\Application\Bus\CommandBus;
use App\Application\Command\Grade\SetGradeYear\SetGradeYearInput;
use App\Domain\Family\ChildId;
use App\Domain\Grade\Day;
use App\Domain\Grade\PeriodKind;
use App\Infrastructure\Http\Grades\GradeRequest;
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
 * PUT /api/children/{childId}/grade-years/{year} : régler les périodes d'une année scolaire.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class SetGradeYearAction
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    #[Route('/children/{childId}/grade-years/{year}', name: 'grades_year_set', requirements: ['childId' => Requirement::UUID_V4], methods: ['PUT'])]
    public function __invoke(ChildId $childId, string $year, #[CurrentUser] AdultUser $user, #[JsonPayload] SetGradeYearPayload $payload): Response
    {
        $schoolYear = GradeRequest::schoolYear($year);
        if ($schoolYear instanceof JsonResponse) {
            return $schoolYear;
        }
        $this->commandBus->dispatch(new SetGradeYearInput(
            $user->id(),
            $childId,
            $schoolYear,
            PeriodKind::from($payload->kind),
            null === $payload->ends ? null : array_map(Day::fromString(...), $payload->ends),
        ));

        return new Response(status: 204);
    }
}
