<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Grades\AddGrade;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Grade\AddGrade\AddGradeInput;
use App\Application\Query\Grade\GetGrade\GetGradeInput;
use App\Domain\Family\ChildId;
use App\Domain\Grade\Day;
use App\Domain\Grade\GradeLabel;
use App\Domain\Grade\GradeSubject;
use App\Domain\Grade\Mark;
use App\Infrastructure\Http\Grades\GradeJson;
use App\Infrastructure\Http\JsonPayload;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * POST /api/children/{childId}/grades : ajouter la note d'un devoir.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class AddGradeAction
{
    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/children/{childId}/grades', name: 'grades_add', requirements: ['childId' => Requirement::UUID_V4], methods: ['POST'])]
    public function __invoke(ChildId $childId, #[CurrentUser] AdultUser $user, #[JsonPayload] AddGradePayload $payload): JsonResponse
    {
        $output = $this->commandBus->dispatch(new AddGradeInput(
            $user->id(),
            $childId,
            GradeSubject::fromString($payload->subject),
            Day::fromString($payload->date),
            Mark::of($payload->value, $payload->outOf, $payload->coefficient, $payload->classAverage),
            null === $payload->label ? null : GradeLabel::fromString($payload->label),
        ));

        return new JsonResponse(
            GradeJson::grade($this->queryBus->ask(new GetGradeInput($user->id(), $childId, $output->gradeId))),
            201,
            ['Cache-Control' => 'no-store'],
        );
    }
}
