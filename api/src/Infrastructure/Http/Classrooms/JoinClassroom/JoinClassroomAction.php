<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms\JoinClassroom;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Classroom\JoinClassroom\JoinClassroomInput;
use App\Application\Query\Family\ChildClassroomOutput;
use App\Application\Query\Family\GetChild\GetChildInput;
use App\Domain\Classroom\DisplayName;
use App\Domain\Classroom\JoinCode;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\Classrooms\ClassroomJson;
use App\Infrastructure\Http\JsonPayload;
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
 * POST /api/children/{childId}/classrooms : rattacher son enfant à une classe avec son code (les autres parents sont
 * prévenus par e-mail).
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class JoinClassroomAction
{
    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
        #[Target('classroom_code')]
        private RateLimiterFactoryInterface $limiter,
    ) {
    }

    #[Route('/children/{childId}/classrooms', name: 'classrooms_join', requirements: ['childId' => Requirement::UUID_V4], methods: ['POST'])]
    public function __invoke(ChildId $childId, #[CurrentUser] AdultUser $user, #[JsonPayload] JoinClassroomPayload $payload): JsonResponse
    {
        // compté avant la recherche du code, comme l'aperçu
        RateLimit::consume($this->limiter->create($user->id()->value));
        $id = $this->commandBus->dispatch(new JoinClassroomInput(
            $user->id(),
            $childId,
            JoinCode::fromString($payload->joinCode),
            DisplayName::fromString($payload->displayName),
        ))->classroomId;
        $classrooms = $this->queryBus->ask(new GetChildInput($user->id(), $childId))->classrooms;
        $classroom = array_find($classrooms, static fn (ChildClassroomOutput $classroom): bool => $classroom->classroomId === $id->value);
        \assert($classroom instanceof ChildClassroomOutput);

        return new JsonResponse(ClassroomJson::childClassroom($classroom), 201, ['Cache-Control' => 'no-store']);
    }
}
