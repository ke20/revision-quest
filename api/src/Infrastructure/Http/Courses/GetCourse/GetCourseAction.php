<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Courses\GetCourse;

use App\Application\Bus\QueryBus;
use App\Application\Query\Course\GetCourse\GetCourseInput;
use App\Domain\Account\AssistantTokenId;
use App\Domain\Course\CourseId;
use App\Infrastructure\Http\Courses\CourseJson;
use App\Infrastructure\Http\RateLimit;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\DependencyInjection\Attribute\Target;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\RateLimiter\RateLimiterFactoryInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * GET /api/courses/{courseId} : un chapitre et son contenu. Lectures de l'assistant IA limitées par jeton
 * (course_read_assistant_token).
 */
#[AsController]
#[IsGranted('ROLE_COURSE_WRITER')]
final readonly class GetCourseAction
{
    public function __construct(
        private QueryBus $queryBus,
        #[Target('course_read_assistant_token')]
        private RateLimiterFactoryInterface $assistantLimiter,
    ) {
    }

    #[Route('/courses/{courseId}', name: 'courses_get', requirements: ['courseId' => Requirement::UUID_V4], methods: ['GET'])]
    public function __invoke(CourseId $courseId, #[CurrentUser] AdultUser $user): JsonResponse
    {
        $tokenId = $user->assistantTokenId();
        if ($tokenId instanceof AssistantTokenId) {
            RateLimit::consume($this->assistantLimiter->create($tokenId->value));
        }

        return new JsonResponse(
            CourseJson::forUser($this->queryBus->ask(new GetCourseInput($user->id(), $courseId)), $user),
            headers: ['Cache-Control' => 'no-store'],
        );
    }
}
