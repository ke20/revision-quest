<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Grades\UpdateGrade;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Grade\UpdateGrade\UpdateGradeInput;
use App\Application\Query\Grade\GetGrade\GetGradeInput;
use App\Domain\Family\ChildId;
use App\Domain\Grade\Day;
use App\Domain\Grade\GradeId;
use App\Domain\Grade\GradeLabel;
use App\Domain\Grade\GradeSubject;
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
 * PATCH /api/children/{childId}/grades/{gradeId} : corriger une note.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class UpdateGradeAction
{
    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/children/{childId}/grades/{gradeId}', name: 'grades_update', requirements: ['childId' => Requirement::UUID_V4, 'gradeId' => Requirement::UUID_V4], methods: ['PATCH'])]
    public function __invoke(ChildId $childId, GradeId $gradeId, #[CurrentUser] AdultUser $user, #[JsonPayload] UpdateGradePayload $payload): JsonResponse
    {
        $this->commandBus->dispatch(new UpdateGradeInput(
            $user->id(),
            $childId,
            $gradeId,
            subject: $payload->has('subject') ? GradeSubject::fromString($payload->subject) : null,
            day: $payload->has('date') ? Day::fromString($payload->date) : null,
            value: $payload->has('value') ? $payload->value : null,
            outOf: $payload->has('outOf') ? $payload->outOf : null,
            coefficient: $payload->has('coefficient') ? $payload->coefficient : null,
            changeClassAverage: $payload->has('classAverage'),
            classAverage: $payload->has('classAverage') ? $payload->classAverage : null,
            changeLabel: $payload->has('label'),
            label: $payload->has('label') && null !== $payload->label ? GradeLabel::fromString($payload->label) : null,
        ));

        return new JsonResponse(
            GradeJson::grade($this->queryBus->ask(new GetGradeInput($user->id(), $childId, $gradeId))),
            headers: ['Cache-Control' => 'no-store'],
        );
    }
}
