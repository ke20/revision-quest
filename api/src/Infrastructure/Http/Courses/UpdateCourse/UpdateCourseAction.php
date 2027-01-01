<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Courses\UpdateCourse;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Course\UpdateCourse\UpdateCourseInput;
use App\Application\Query\Course\GetCourse\GetCourseInput;
use App\Domain\Course\CourseId;
use App\Infrastructure\Http\ContractSchema;
use App\Infrastructure\Http\Courses\CourseJson;
use App\Infrastructure\Http\Courses\CourseRequest;
use App\Infrastructure\Http\JsonPayload;
use App\Infrastructure\Http\Problem\Problem;
use App\Infrastructure\Http\Problem\ProblemType;
use App\Infrastructure\Http\RateLimit;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\DependencyInjection\Attribute\Target;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\RateLimiter\RateLimiterFactoryInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * PUT /api/courses/{courseId} : remplace le contenu d'un chapitre, si personne ne l'a modifié depuis sa lecture ; sinon
 * 409 avec le chapitre actuel.
 */
#[AsController]
#[IsGranted('ROLE_COURSE_WRITER')]
final readonly class UpdateCourseAction
{
    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
        private ContractSchema $schema,
        #[Target('course_write_adult')]
        private RateLimiterFactoryInterface $limiter,
    ) {
    }

    #[Route('/courses/{courseId}', name: 'courses_update', requirements: ['courseId' => Requirement::UUID_V4], methods: ['PUT'])]
    public function __invoke(CourseId $courseId, Request $request, #[CurrentUser] AdultUser $user, #[JsonPayload] UpdateCoursePayload $payload): JsonResponse
    {
        RateLimit::consume($this->limiter->create($user->id()->value));
        $body = CourseRequest::read($request, $this->schema, 'CourseUpdate');
        if ($body instanceof JsonResponse) {
            return $body;
        }
        $content = $body->content();
        if ($content instanceof JsonResponse) {
            return $content;
        }

        $output = $this->commandBus->dispatch(new UpdateCourseInput($user->id(), $courseId, $payload->baseVersion, $content));
        $course = CourseJson::forUser($this->queryBus->ask(new GetCourseInput($user->id(), $courseId)), $user);
        if (!$output->written) {
            return Problem::of(ProblemType::CourseConflict, ['current' => $course]);
        }

        return new JsonResponse($course, headers: ['Cache-Control' => 'no-store']);
    }
}
