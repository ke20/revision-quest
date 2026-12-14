<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms\GetClassroomChildChapterStats;

use App\Application\Bus\QueryBus;
use App\Application\Query\Classroom\GetClassroomChildChapterStats\GetClassroomChildChapterStatsInput;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\Children\PeriodQuery;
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
 * GET /api/classrooms/{classroomId}/children/{childId}/chapter-stats : les chapitres d'un élève sur une période
 * (enseignant).
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class GetClassroomChildChapterStatsAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/classrooms/{classroomId}/children/{childId}/chapter-stats', name: 'classrooms_child_chapter_stats', requirements: ['classroomId' => Requirement::UUID_V4, 'childId' => Requirement::UUID_V4], methods: ['GET'])]
    public function __invoke(ClassroomId $classroomId, ChildId $childId, #[CurrentUser] AdultUser $user, #[MapQueryString(validationFailedStatusCode: 400)] PeriodQuery $query = new PeriodQuery()): JsonResponse
    {
        $stats = $this->queryBus->ask(new GetClassroomChildChapterStatsInput($user->id(), $classroomId, $childId, $query->days));

        return new JsonResponse(
            ['days' => $stats->days, 'chapters' => array_map(ProgressJson::chapterStat(...), $stats->chapters)],
            headers: ['Cache-Control' => 'no-store'],
        );
    }
}
