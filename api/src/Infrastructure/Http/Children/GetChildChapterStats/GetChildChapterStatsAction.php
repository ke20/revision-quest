<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Children\GetChildChapterStats;

use App\Application\Bus\QueryBus;
use App\Application\Query\Progress\GetChildChapterStats\ChapterStatOutput;
use App\Application\Query\Progress\GetChildChapterStats\GetChildChapterStatsInput;
use App\Application\Query\Progress\GetChildChapterStats\PreviousPeriodOutput;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\Children\PeriodQuery;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\HttpKernel\Attribute\MapQueryString;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * GET /api/children/{childId}/chapter-stats : erreurs, réussite et temps de jeu par chapitre, sur une période.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class GetChildChapterStatsAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/children/{childId}/chapter-stats', name: 'children_chapter_stats', requirements: ['childId' => Requirement::UUID_V4], methods: ['GET'])]
    public function __invoke(ChildId $childId, #[CurrentUser] AdultUser $user, #[MapQueryString(validationFailedStatusCode: 400)] PeriodQuery $query = new PeriodQuery()): JsonResponse
    {
        $stats = $this->queryBus->ask(new GetChildChapterStatsInput($user->id(), $childId, $query->days));

        return new JsonResponse(
            [
                'days' => $stats->days,
                'chapters' => array_map(static fn (ChapterStatOutput $chapter): array => [
                    'pack' => $chapter->pack,
                    'mistakes' => $chapter->mistakes,
                    'repeatedExercises' => $chapter->repeatedExercises,
                    'answered' => $chapter->answered,
                    'correct' => $chapter->correct,
                    'seconds' => $chapter->seconds,
                    'previous' => $chapter->previous instanceof PreviousPeriodOutput ? [
                        'mistakes' => $chapter->previous->mistakes,
                        'answered' => $chapter->previous->answered,
                        'correct' => $chapter->previous->correct,
                    ] : null,
                ], $stats->chapters),
            ],
            headers: ['Cache-Control' => 'no-store'],
        );
    }
}
