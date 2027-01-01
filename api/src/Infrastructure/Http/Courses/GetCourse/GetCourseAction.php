<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Courses\GetCourse;

use App\Application\Bus\QueryBus;
use App\Application\Query\Course\GetCourse\GetCourseInput;
use App\Domain\Course\CourseId;
use App\Infrastructure\Http\Courses\CourseJson;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * GET /api/courses/{courseId} : un chapitre et son contenu.
 */
#[AsController]
#[IsGranted('ROLE_COURSE_WRITER')]
final readonly class GetCourseAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/courses/{courseId}', name: 'courses_get', requirements: ['courseId' => Requirement::UUID_V4], methods: ['GET'])]
    public function __invoke(CourseId $courseId, #[CurrentUser] AdultUser $user): JsonResponse
    {
        return new JsonResponse(
            CourseJson::forUser($this->queryBus->ask(new GetCourseInput($user->id(), $courseId)), $user),
            headers: ['Cache-Control' => 'no-store'],
        );
    }
}
