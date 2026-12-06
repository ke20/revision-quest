<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Children\SetChildPin;

use App\Application\Bus\CommandBus;
use App\Application\Command\Family\SetChildPin\SetChildPinInput;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\JsonPayload;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * PUT /api/children/{childId}/pin : le parent fait choisir son code à l'enfant (ou un nouveau, code oublié).
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class SetChildPinAction
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    #[Route('/children/{childId}/pin', name: 'children_set_pin', requirements: ['childId' => Requirement::UUID_V4], methods: ['PUT'])]
    public function __invoke(ChildId $childId, #[CurrentUser] AdultUser $user, #[JsonPayload] SetChildPinPayload $payload): Response
    {
        $this->commandBus->dispatch(new SetChildPinInput($user->id(), $childId, $payload->pin));

        return new Response(status: 204);
    }
}
