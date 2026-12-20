<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Devices\LookUpLoginCard;

use App\Application\Bus\QueryBus;
use App\Application\Query\Device\LookUpLoginCard\LookUpLoginCardInput;
use App\Infrastructure\Http\JsonPayload;
use App\Infrastructure\Http\RateLimit;
use Symfony\Component\DependencyInjection\Attribute\Target;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\RateLimiter\RateLimiterFactoryInterface;
use Symfony\Component\Routing\Attribute\Route;

/**
 * POST /api/devices/card-lookups : le type du code qui va avec une carte de connexion. Même limite de débit que la
 * liaison (device_pairing_ip), essais des deux ensemble.
 */
#[AsController]
final readonly class LookUpLoginCardAction
{
    public function __construct(
        private QueryBus $queryBus,
        #[Target('device_pairing_ip')]
        private RateLimiterFactoryInterface $limiter,
    ) {
    }

    #[Route('/devices/card-lookups', name: 'devices_card_lookup', methods: ['POST'])]
    public function __invoke(Request $request, #[JsonPayload] LookUpLoginCardPayload $payload): JsonResponse
    {
        RateLimit::consume($this->limiter->create(RateLimit::clientKey($request)));
        $output = $this->queryBus->ask(new LookUpLoginCardInput($payload->card));

        return new JsonResponse(['pinKind' => $output->pinKind], 200, ['Cache-Control' => 'no-store']);
    }
}
