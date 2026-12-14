<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms\CreateClassroom;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Classroom\CreateClassroom\CreateClassroomInput;
use App\Application\Query\Classroom\GetClassroom\GetClassroomInput;
use App\Domain\Classroom\ClassroomName;
use App\Domain\Classroom\Subject;
use App\Infrastructure\Http\Classrooms\ClassroomJson;
use App\Infrastructure\Http\JsonPayload;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * POST /api/classrooms : créer une classe, dont on devient l'enseignant.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class CreateClassroomAction
{
    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
        private UrlGeneratorInterface $urls,
    ) {
    }

    #[Route('/classrooms', name: 'classrooms_create', methods: ['POST'])]
    public function __invoke(#[CurrentUser] AdultUser $user, #[JsonPayload] CreateClassroomPayload $payload): JsonResponse
    {
        $id = $this->commandBus->dispatch(new CreateClassroomInput(
            $user->id(),
            ClassroomName::fromString($payload->name),
            null === $payload->subjects ? null : array_map(Subject::fromString(...), $payload->subjects),
        ))->classroomId;
        $classroom = $this->queryBus->ask(new GetClassroomInput($user->id(), $id))->classroom;

        return new JsonResponse(ClassroomJson::of($classroom), 201, [
            'Location' => $this->urls->generate('classrooms_get', ['classroomId' => $classroom->id]),
            'Cache-Control' => 'no-store',
        ]);
    }
}
