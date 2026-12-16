<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Grades\GetGradeBook;

use App\Application\Bus\QueryBus;
use App\Application\Query\Grade\GetGradeBook\GetGradeBookInput;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\Grades\GradeJson;
use App\Infrastructure\Http\Grades\GradeRequest;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * GET /api/children/{childId}/grades : les notes d'un enfant sur une année scolaire (`year`, sinon l'année en cours).
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class GetGradeBookAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/children/{childId}/grades', name: 'grades_book', requirements: ['childId' => Requirement::UUID_V4], methods: ['GET'])]
    public function __invoke(ChildId $childId, Request $request, #[CurrentUser] AdultUser $user): JsonResponse
    {
        $year = GradeRequest::year($request);
        if ($year instanceof JsonResponse) {
            return $year;
        }

        return new JsonResponse(
            GradeJson::book($this->queryBus->ask(new GetGradeBookInput($user->id(), $childId, $year))),
            headers: ['Cache-Control' => 'no-store'],
        );
    }
}
