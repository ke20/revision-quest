<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Children\GetChildActivity;

use App\Application\Bus\QueryBus;
use App\Application\Query\Progress\GetChildActivity\GetChildActivityInput;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\Children\GetChildChapterStats\ChapterStatsQuery;
use App\Infrastructure\Http\Children\ProgressJson;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\HttpKernel\Attribute\MapQueryString;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * GET /api/children/{childId}/activity : le temps de jeu par jour sur une période (`days`), pour les graphiques.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class GetChildActivityAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/children/{childId}/activity', name: 'children_activity', requirements: ['childId' => Requirement::UUID_V4], methods: ['GET'])]
    public function __invoke(ChildId $childId, #[CurrentUser] AdultUser $user, #[MapQueryString(validationFailedStatusCode: 400)] ChapterStatsQuery $query = new ChapterStatsQuery()): JsonResponse
    {
        $activity = $this->queryBus->ask(new GetChildActivityInput($user->id(), $childId, $query->days));

        return new JsonResponse(['days' => ProgressJson::playTime($activity->days)], headers: ['Cache-Control' => 'no-store']);
    }
}
