<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Children\GetChildChapterStats;

use App\Application\Bus\QueryBus;
use App\Application\Query\Progress\GetChildChapterStats\GetChildChapterStatsInput;
use App\Domain\Family\ChildId;
use App\Domain\Progress\PackStats;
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
    public function __invoke(ChildId $childId, #[CurrentUser] AdultUser $user, #[MapQueryString(validationFailedStatusCode: 400)] ChapterStatsQuery $query = new ChapterStatsQuery()): JsonResponse
    {
        $stats = $this->queryBus->ask(new GetChildChapterStatsInput($user->id(), $childId, $query->days));
        $previous = $stats->previous;

        return new JsonResponse(
            [
                'days' => $stats->days,
                'chapters' => array_map(static fn (PackStats $chapter): array => [
                    'pack' => $chapter->pack,
                    'mistakes' => $chapter->mistakes,
                    'repeatedExercises' => $chapter->repeatedExercises,
                    'answered' => $chapter->answered,
                    'correct' => $chapter->correct,
                    'seconds' => $chapter->seconds,
                    'previous' => null === $previous ? null : [
                        'mistakes' => ($previous[$chapter->pack] ?? null)->mistakes ?? 0,
                        'answered' => ($previous[$chapter->pack] ?? null)->answered ?? 0,
                        'correct' => ($previous[$chapter->pack] ?? null)->correct ?? 0,
                    ],
                ], $stats->chapters),
            ],
            headers: ['Cache-Control' => 'no-store'],
        );
    }
}
