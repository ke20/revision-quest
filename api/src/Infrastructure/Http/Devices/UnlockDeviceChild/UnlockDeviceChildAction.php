<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Devices\UnlockDeviceChild;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Device\UnlockDeviceChild\UnlockDeviceChildInput;
use App\Application\Query\Device\GetDeviceChild\GetDeviceChildInput;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\DeviceCookie;
use App\Infrastructure\Http\Devices\DeviceJson;
use App\Infrastructure\Http\JsonPayload;
use App\Infrastructure\Http\Problem\Problem;
use App\Infrastructure\Http\Problem\ProblemType;
use App\Infrastructure\Http\RateLimit;
use Symfony\Component\DependencyInjection\Attribute\Target;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\RateLimiter\RateLimiterFactoryInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;

/**
 * POST /api/devices/me/children/{childId}/unlock : l'enfant se déverrouille avec son code sur un poste partagé.
 */
#[AsController]
final readonly class UnlockDeviceChildAction
{
    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
        #[Target('device_unlock_ip')]
        private RateLimiterFactoryInterface $ipLimiter,
        #[Target('device_unlock_device')]
        private RateLimiterFactoryInterface $deviceLimiter,
    ) {
    }

    #[Route('/devices/me/children/{childId}/unlock', name: 'devices_unlock', requirements: ['childId' => Requirement::UUID_V4], methods: ['POST'])]
    public function __invoke(ChildId $childId, Request $request, #[JsonPayload] UnlockDeviceChildPayload $payload): JsonResponse
    {
        $key = DeviceCookie::requiredKey($request);
        // la clé de l'appareil n'est jamais gardée en clair, même dans le cache des compteurs
        RateLimit::consume($this->ipLimiter->create(RateLimit::clientKey($request)), $this->deviceLimiter->create(hash('sha256', $key->value)));
        $output = $this->commandBus->dispatch(new UnlockDeviceChildInput($key, $childId, $payload->pin));
        if (!$output->unlocked) {
            return Problem::of(ProblemType::WrongPin, ['attemptsLeft' => $output->attemptsLeft]);
        }

        return new JsonResponse(DeviceJson::child($this->queryBus->ask(new GetDeviceChildInput($key, $childId))), headers: ['Cache-Control' => 'no-store']);
    }
}
