<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Me\ChooseRole;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Account\ChooseRole\ChooseRoleInput;
use App\Application\Query\Account\GetAccount\GetAccountInput;
use App\Domain\Account\Role;
use App\Infrastructure\Http\JsonPayload;
use App\Infrastructure\Http\Me\AccountJson;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * PUT /api/me/role : choisir le rôle du compte (parent ou enseignant), après la politique de confidentialité.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class ChooseRoleAction
{
    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/me/role', name: 'me_choose_role', methods: ['PUT'])]
    public function __invoke(
        #[CurrentUser] AdultUser $user,
        #[JsonPayload] ChooseRolePayload $payload,
    ): JsonResponse {
        $this->commandBus->dispatch(new ChooseRoleInput($user->id(), Role::fromString($payload->role)));

        return new JsonResponse(AccountJson::of($this->queryBus->ask(new GetAccountInput($user->id()))), headers: ['Cache-Control' => 'no-store']);
    }
}
