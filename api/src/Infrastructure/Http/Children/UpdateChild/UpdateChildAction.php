<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Children\UpdateChild;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Family\UpdateChild\UpdateChildInput;
use App\Application\Query\Family\GetChild\GetChildInput;
use App\Domain\Family\Avatar;
use App\Domain\Family\ChildId;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Infrastructure\Http\Children\ChildJson;
use App\Infrastructure\Http\JsonPayload;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * PATCH /api/children/{childId} : changer le pseudo, le niveau ou l'avatar.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class UpdateChildAction
{
    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/children/{childId}', name: 'children_update', requirements: ['childId' => Requirement::UUID_V4], methods: ['PATCH'])]
    public function __invoke(ChildId $childId, #[CurrentUser] AdultUser $user, #[JsonPayload] UpdateChildPayload $payload): JsonResponse
    {
        $this->commandBus->dispatch(new UpdateChildInput(
            $user->id(),
            $childId,
            isset($payload->pseudo) ? Pseudo::fromString($payload->pseudo) : null,
            isset($payload->level) ? Level::fromString($payload->level) : null,
            isset($payload->avatar) ? Avatar::fromString($payload->avatar) : null,
        ));
        $child = $this->queryBus->ask(new GetChildInput($user->id(), $childId));

        return new JsonResponse(ChildJson::of($child), headers: ['Cache-Control' => 'no-store']);
    }
}
