<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Courses\ListDeviceCourses;

use App\Application\Bus\QueryBus;
use App\Application\Query\Course\ListDeviceCourses\ListDeviceCoursesInput;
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
 * GET /api/devices/me/children/{childId}/courses : les chapitres donnés à l'enfant, sans leur contenu.
 */
#[AsController]
final readonly class ListDeviceCoursesAction
{
    public function __construct(
        private QueryBus $queryBus,
        #[Target('course_device_child')]
        private RateLimiterFactoryInterface $limiter,
    ) {
    }

    #[Route('/devices/me/children/{childId}/courses', name: 'devices_me_child_courses', requirements: ['childId' => Requirement::UUID_V4], methods: ['GET'])]
    public function __invoke(ChildId $childId, Request $request): JsonResponse
    {
        $key = DeviceCookie::requiredKey($request);
        RateLimit::consume($this->limiter->create(RateLimit::deviceChildKey($key->value, $childId->value)));
        $output = $this->queryBus->ask(new ListDeviceCoursesInput($key, $childId));

        return new JsonResponse(
            array_map(CourseJson::deviceCourse(...), $output->courses),
            headers: ['Cache-Control' => 'no-store'],
        );
    }
}
