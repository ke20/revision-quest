<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Children\CreateChild;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Family\CreateChild\CreateChildInput;
use App\Application\Query\Family\GetChild\GetChildInput;
use App\Domain\Family\Avatar;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Infrastructure\Http\Children\ChildJson;
use App\Infrastructure\Http\JsonPayload;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * POST /api/children : créer le profil d'un enfant, dont on devient le premier parent.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class CreateChildAction
{
    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
        private UrlGeneratorInterface $urls,
    ) {
    }

    #[Route('/children', name: 'children_create', methods: ['POST'])]
    public function __invoke(#[CurrentUser] AdultUser $user, #[JsonPayload] CreateChildPayload $payload): JsonResponse
    {
        $output = $this->commandBus->dispatch(new CreateChildInput(
            $user->id(),
            Pseudo::fromString($payload->pseudo),
            Level::fromString($payload->level),
            Avatar::fromString($payload->avatar),
        ));
        $child = $this->queryBus->ask(new GetChildInput($user->id(), $output->childId));

        return new JsonResponse(ChildJson::of($child), 201, [
            'Location' => $this->urls->generate('children_get', ['childId' => $child->id]),
            'Cache-Control' => 'no-store',
        ]);
    }
}
