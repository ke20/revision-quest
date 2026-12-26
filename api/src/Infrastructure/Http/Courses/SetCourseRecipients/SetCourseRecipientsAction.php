<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Courses\SetCourseRecipients;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Course\SetCourseRecipients\SetCourseRecipientsInput;
use App\Application\Query\Course\GetCourse\GetCourseInput;
use App\Domain\Course\CourseId;
use App\Domain\Course\Exception\CourseNotFoundException;
use App\Infrastructure\Http\ContractSchema;
use App\Infrastructure\Http\Courses\CourseJson;
use App\Infrastructure\Http\Courses\CourseRequest;
use App\Infrastructure\Http\JsonPayload;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * PUT /api/courses/{courseId}/recipients : choisir à qui le chapitre est donné, parmi les destinataires que l'adulte
 * voit. Un parent qui retire tous ses enfants d'un chapitre écrit par un autre ne le voit plus : 204, sans corps.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class SetCourseRecipientsAction
{
    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
        private ContractSchema $schema,
    ) {
    }

    #[Route('/courses/{courseId}/recipients', name: 'courses_set_recipients', requirements: ['courseId' => Requirement::UUID_V4], methods: ['PUT'])]
    public function __invoke(CourseId $courseId, Request $request, #[CurrentUser] AdultUser $user, #[JsonPayload] SetCourseRecipientsPayload $payload): Response
    {
        $body = CourseRequest::read($request, $this->schema, 'CourseRecipients');
        if ($body instanceof JsonResponse) {
            return $body;
        }
        $this->commandBus->dispatch(new SetCourseRecipientsInput(
            $user->id(),
            $courseId,
            CourseRequest::childIds($body->body),
            CourseRequest::classroomIds($body->body),
        ));
        try {
            $course = CourseJson::course($this->queryBus->ask(new GetCourseInput($user->id(), $courseId)));
        } catch (CourseNotFoundException) {
            return new Response(status: 204);
        }
        unset($course['content']);

        return new JsonResponse($course, headers: ['Cache-Control' => 'no-store']);
    }
}
