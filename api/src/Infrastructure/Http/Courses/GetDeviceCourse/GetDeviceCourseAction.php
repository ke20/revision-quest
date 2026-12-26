<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Courses\GetDeviceCourse;

use App\Application\Bus\QueryBus;
use App\Application\Query\Course\GetDeviceCourse\GetDeviceCourseInput;
use App\Domain\Course\CourseId;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\Courses\CourseJson;
use App\Infrastructure\Http\DeviceCookie;
use App\Infrastructure\Http\RateLimit;
use Symfony\Component\DependencyInjection\Attribute\Target;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\RateLimiter\RateLimiterFactoryInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;

/**
 * GET /api/devices/me/children/{childId}/courses/{courseId} : le contenu d'un chapitre donné à l'enfant.
 */
#[AsController]
final readonly class GetDeviceCourseAction
{
    public function __construct(
        private QueryBus $queryBus,
        #[Target('course_content_device_child')]
        private RateLimiterFactoryInterface $limiter,
    ) {
    }

    #[Route('/devices/me/children/{childId}/courses/{courseId}', name: 'devices_me_child_course', requirements: ['childId' => Requirement::UUID_V4, 'courseId' => Requirement::UUID_V4], methods: ['GET'])]
    public function __invoke(ChildId $childId, CourseId $courseId, Request $request): JsonResponse
    {
        $key = DeviceCookie::requiredKey($request);
        RateLimit::consume($this->limiter->create(RateLimit::deviceChildKey($key->value, $childId->value)));

        return new JsonResponse(
            CourseJson::deviceCourse($this->queryBus->ask(new GetDeviceCourseInput($key, $childId, $courseId))),
            headers: ['Cache-Control' => 'no-store'],
        );
    }
}
