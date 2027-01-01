<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Courses\CreateCourse;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Course\CreateCourse\CreateCourseInput;
use App\Application\Query\Course\GetCourse\GetCourseInput;
use App\Domain\Classroom\Subject;
use App\Domain\Family\Level;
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
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * POST /api/courses : ajouter un chapitre, écrit dans l'éditeur ou importé. L'assistant IA de l'adulte le crée donné
 * à personne : l'adulte choisit ensuite les destinataires.
 */
#[AsController]
#[IsGranted('ROLE_COURSE_WRITER')]
final readonly class CreateCourseAction
{
    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
        private ContractSchema $schema,
        #[Target('course_write_adult')]
        private RateLimiterFactoryInterface $limiter,
    ) {
    }

    #[Route('/courses', name: 'courses_create', methods: ['POST'])]
    public function __invoke(Request $request, #[CurrentUser] AdultUser $user, #[JsonPayload] CreateCoursePayload $payload): JsonResponse
    {
        RateLimit::consume($this->limiter->create($user->id()->value));
        $body = CourseRequest::read($request, $this->schema, 'CourseCreate');
        if ($body instanceof JsonResponse) {
            return $body;
        }
        $content = $body->content();
        if ($content instanceof JsonResponse) {
            return $content;
        }
        $recipients = $body->body->recipients;
        \assert($recipients instanceof \stdClass);
        if ($user->isAssistant() && ([] !== $recipients->childIds || [] !== $recipients->classroomIds)) {
            return Problem::of(ProblemType::Validation, ['violations' => [['field' => 'recipients', 'message' => 'Un assistant enregistre le chapitre sans le donner : les destinataires se choisissent dans l\'espace adulte.']]]);
        }

        $output = $this->commandBus->dispatch(new CreateCourseInput(
            $user->id(),
            Level::fromString($payload->level),
            Subject::fromString($payload->subject),
            $content,
            CourseRequest::childIds($recipients),
            CourseRequest::classroomIds($recipients),
        ));

        return new JsonResponse(
            CourseJson::forUser($this->queryBus->ask(new GetCourseInput($user->id(), $output->courseId)), $user),
            201,
            ['Cache-Control' => 'no-store'],
        );
    }
}
