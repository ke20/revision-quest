<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms\GetClassroomProgress;

use App\Application\Bus\QueryBus;
use App\Application\Query\Classroom\GetClassroomProgress\ClassroomChapterStatOutput;
use App\Application\Query\Classroom\GetClassroomProgress\ClassroomChildSummaryOutput;
use App\Application\Query\Classroom\GetClassroomProgress\GetClassroomProgressInput;
use App\Application\Query\Classroom\GetClassroomProgress\MissedExerciseOutput;
use App\Domain\Classroom\ClassroomId;
use App\Infrastructure\Http\Children\PeriodQuery;
use App\Infrastructure\Http\Classrooms\ClassroomJson;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\HttpKernel\Attribute\MapQueryString;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * GET /api/classrooms/{classroomId}/progress : élèves et chapitres de la classe, sur une période (enseignant).
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class GetClassroomProgressAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/classrooms/{classroomId}/progress', name: 'classrooms_progress', requirements: ['classroomId' => Requirement::UUID_V4], methods: ['GET'])]
    public function __invoke(ClassroomId $classroomId, #[CurrentUser] AdultUser $user, #[MapQueryString(validationFailedStatusCode: 400)] PeriodQuery $query = new PeriodQuery()): JsonResponse
    {
        $progress = $this->queryBus->ask(new GetClassroomProgressInput($user->id(), $classroomId, $query->days));

        return new JsonResponse(
            [
                'classroom' => ClassroomJson::of($progress->classroom),
                'days' => $progress->days,
                'children' => array_map(static fn (ClassroomChildSummaryOutput $child): array => [
                    ...ClassroomJson::member($child->member),
                    'lastPlayedOn' => $child->lastPlayedOn,
                ], $progress->children),
                'chapters' => array_map(static fn (ClassroomChapterStatOutput $chapter): array => [
                    'childId' => $chapter->childId,
                    'pack' => $chapter->pack,
                    'mistakes' => $chapter->mistakes,
                    'repeatedExercises' => $chapter->repeatedExercises,
                    'answered' => $chapter->answered,
                    'correct' => $chapter->correct,
                    'seconds' => $chapter->seconds,
                ], $progress->chapters),
                'missedExercises' => array_map(static fn (MissedExerciseOutput $missed): array => [
                    'pack' => $missed->pack,
                    'exercise' => $missed->exercise,
                    'children' => $missed->children,
                    'mistakes' => $missed->mistakes,
                ], $progress->missedExercises),
            ],
            headers: ['Cache-Control' => 'no-store'],
        );
    }
}
