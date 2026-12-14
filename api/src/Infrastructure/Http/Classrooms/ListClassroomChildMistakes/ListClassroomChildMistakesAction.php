<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms\ListClassroomChildMistakes;

use App\Application\Bus\QueryBus;
use App\Application\Query\Classroom\GetClassroomChildMistakes\GetClassroomChildMistakesInput;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\Children\MistakesQuery;
use App\Infrastructure\Http\Events\EventJson;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\HttpKernel\Attribute\MapQueryString;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * GET /api/classrooms/{classroomId}/children/{childId}/mistakes : les erreurs d'un élève dans un chapitre, sur une
 * période, par pages (enseignant).
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class ListClassroomChildMistakesAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/classrooms/{classroomId}/children/{childId}/mistakes', name: 'classrooms_child_mistakes', requirements: ['classroomId' => Requirement::UUID_V4, 'childId' => Requirement::UUID_V4], methods: ['GET'])]
    public function __invoke(ClassroomId $classroomId, ChildId $childId, #[CurrentUser] AdultUser $user, #[MapQueryString(validationFailedStatusCode: 400)] MistakesQuery $query): JsonResponse
    {
        $page = $this->queryBus->ask(new GetClassroomChildMistakesInput($user->id(), $classroomId, $childId, $query->pack, $query->days, $query->before));

        return new JsonResponse(['mistakes' => array_map(EventJson::of(...), $page->mistakes)], headers: ['Cache-Control' => 'no-store']);
    }
}
