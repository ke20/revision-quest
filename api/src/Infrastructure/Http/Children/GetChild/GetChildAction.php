<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Children\GetChild;

use App\Application\Bus\QueryBus;
use App\Application\Query\Family\GetChild\GetChildInput;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\Children\ChildJson;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * GET /api/children/{childId} : un enfant dont on est parent (sinon 404).
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class GetChildAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/children/{childId}', name: 'children_get', requirements: ['childId' => Requirement::UUID_V4], methods: ['GET'])]
    public function __invoke(ChildId $childId, #[CurrentUser] AdultUser $user): JsonResponse
    {
        $child = $this->queryBus->ask(new GetChildInput($user->id(), $childId));

        return new JsonResponse(ChildJson::of($child), headers: ['Cache-Control' => 'no-store']);
    }
}
