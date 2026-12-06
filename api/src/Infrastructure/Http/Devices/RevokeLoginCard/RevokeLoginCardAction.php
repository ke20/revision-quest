<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Devices\RevokeLoginCard;

use App\Application\Bus\CommandBus;
use App\Application\Command\Device\RevokeLoginCard\RevokeLoginCardInput;
use App\Domain\Family\ChildId;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * DELETE /api/children/{childId}/login-card : désactive la carte (perdue).
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class RevokeLoginCardAction
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    #[Route('/children/{childId}/login-card', name: 'devices_revoke_login_card', requirements: ['childId' => Requirement::UUID_V4], methods: ['DELETE'])]
    public function __invoke(ChildId $childId, #[CurrentUser] AdultUser $user): Response
    {
        $this->commandBus->dispatch(new RevokeLoginCardInput($user->id(), $childId));

        return new Response(status: 204);
    }
}
