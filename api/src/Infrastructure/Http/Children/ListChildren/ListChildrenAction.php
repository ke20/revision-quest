<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Children\ListChildren;

use App\Application\Bus\QueryBus;
use App\Application\Query\Family\ListChildren\ListChildrenInput;
use App\Infrastructure\Http\Children\ChildJson;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * GET /api/children : les enfants dont on est parent.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class ListChildrenAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/children', name: 'children_list', methods: ['GET'])]
    public function __invoke(#[CurrentUser] AdultUser $user): JsonResponse
    {
        $output = $this->queryBus->ask(new ListChildrenInput($user->id()));

        return new JsonResponse(array_map(ChildJson::of(...), $output->children), headers: ['Cache-Control' => 'no-store']);
    }
}
