<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms\PreviewClassroom;

use App\Application\Bus\QueryBus;
use App\Application\Query\Classroom\PreviewClassroom\PreviewClassroomInput;
use App\Domain\Classroom\JoinCode;
use App\Infrastructure\Http\Classrooms\ClassroomJson;
use App\Infrastructure\Http\RateLimit;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\DependencyInjection\Attribute\Target;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\RateLimiter\RateLimiterFactoryInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * GET /api/classroom-codes/{joinCode} : voir une classe par son code avant d'y rattacher son enfant.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class PreviewClassroomAction
{
    public function __construct(
        private QueryBus $queryBus,
        #[Target('classroom_code')]
        private RateLimiterFactoryInterface $limiter,
    ) {
    }

    #[Route('/classroom-codes/{joinCode}', name: 'classrooms_preview', requirements: ['joinCode' => '[A-HJ-NP-Za-hj-np-z2-9]{3}-?[A-HJ-NP-Za-hj-np-z2-9]{3}'], methods: ['GET'])]
    public function __invoke(string $joinCode, #[CurrentUser] AdultUser $user): JsonResponse
    {
        // compté avant la recherche : chercher des classes au hasard coûte un essai, trouvé ou non
        RateLimit::consume($this->limiter->create($user->id()->value));
        $preview = $this->queryBus->ask(new PreviewClassroomInput($user->id(), JoinCode::fromString($joinCode)));

        return new JsonResponse(ClassroomJson::preview($preview), headers: ['Cache-Control' => 'no-store']);
    }
}
