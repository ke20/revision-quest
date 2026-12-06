<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Devices\CreateLoginCard;

use App\Application\Bus\CommandBus;
use App\Application\Command\Device\CreateLoginCard\CreateLoginCardInput;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\JsonDate;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * POST /api/children/{childId}/login-card : crée ou régénère la carte de connexion ; ses secrets ne sont montrés qu'ici.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class CreateLoginCardAction
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    #[Route('/children/{childId}/login-card', name: 'devices_create_login_card', requirements: ['childId' => Requirement::UUID_V4], methods: ['POST'])]
    public function __invoke(ChildId $childId, #[CurrentUser] AdultUser $user): JsonResponse
    {
        $output = $this->commandBus->dispatch(new CreateLoginCardInput($user->id(), $childId));

        return new JsonResponse(
            ['secret' => $output->secret, 'code' => $output->code, 'createdAt' => JsonDate::format($output->issuedAt)],
            201,
            ['Cache-Control' => 'no-store'],
        );
    }
}
