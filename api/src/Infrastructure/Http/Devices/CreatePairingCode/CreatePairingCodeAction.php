<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Devices\CreatePairingCode;

use App\Application\Bus\CommandBus;
use App\Application\Command\Device\CreatePairingCode\CreatePairingCodeInput;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\JsonDate;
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
 * POST /api/children/{childId}/pairing-codes : un code pour relier un appareil (valable 10 minutes, une seule fois).
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class CreatePairingCodeAction
{
    public function __construct(
        private CommandBus $commandBus,
        #[Target('pairing_code_adult')]
        private RateLimiterFactoryInterface $limiter,
    ) {
    }

    #[Route('/children/{childId}/pairing-codes', name: 'devices_create_pairing_code', requirements: ['childId' => Requirement::UUID_V4], methods: ['POST'])]
    public function __invoke(ChildId $childId, #[CurrentUser] AdultUser $user): JsonResponse
    {
        RateLimit::consume($this->limiter->create($user->id()->value));
        $output = $this->commandBus->dispatch(new CreatePairingCodeInput($user->id(), $childId));

        return new JsonResponse(['code' => $output->code, 'expiresAt' => JsonDate::format($output->expiresAt)], 201, ['Cache-Control' => 'no-store']);
    }
}
