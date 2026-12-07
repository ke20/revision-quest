<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Devices\PairDevice;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Device\PairDevice\PairDeviceInput;
use App\Application\Command\Device\PairDevice\PairedDeviceOutput;
use App\Application\Query\Device\GetDeviceChild\GetDeviceChildInput;
use App\Application\Query\Sync\GetSave\GetSaveInput;
use App\Application\Query\Sync\SaveOutput;
use App\Domain\Device\DeviceLabel;
use App\Infrastructure\Http\DeviceCookie;
use App\Infrastructure\Http\Devices\DeviceJson;
use App\Infrastructure\Http\JsonPayload;
use App\Infrastructure\Http\Problem\Problem;
use App\Infrastructure\Http\Problem\ProblemType;
use App\Infrastructure\Http\RateLimit;
use App\Infrastructure\Http\Sync\SyncJson;
use Symfony\Component\DependencyInjection\Attribute\Target;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\RateLimiter\RateLimiterFactoryInterface;
use Symfony\Component\Routing\Attribute\Route;

/**
 * POST /api/devices/pairings : relie cet appareil à un enfant et pose (ou repose) le cookie rq_device. Un appareil
 * déjà relié garde sa clé et ajoute l'enfant, si c'est un poste partagé ou la même famille. Rend aussi la copie du
 * serveur, que le jeu fusionne avec la sienne.
 */
#[AsController]
final readonly class PairDeviceAction
{
    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
        #[Target('device_pairing_ip')]
        private RateLimiterFactoryInterface $limiter,
    ) {
    }

    #[Route('/devices/pairings', name: 'devices_pair', methods: ['POST'])]
    public function __invoke(Request $request, #[JsonPayload] PairDevicePayload $payload): JsonResponse
    {
        RateLimit::consume($this->limiter->create(RateLimit::clientKey($request)));
        $deviceKey = DeviceCookie::key($request);
        $label = isset($payload->label) ? DeviceLabel::fromString($payload->label) : null;
        $shared = isset($payload->shared) && $payload->shared;
        $output = $this->commandBus->dispatch(isset($payload->pairingCode)
            ? PairDeviceInput::withPairingCode($payload->pairingCode, $deviceKey, $label, $shared)
            : PairDeviceInput::withCard($payload->card, $payload->pin, $deviceKey, $label, $shared));
        $paired = $output->paired;
        if (!$paired instanceof PairedDeviceOutput) {
            return Problem::of(ProblemType::WrongPin, ['attemptsLeft' => $output->attemptsLeft]);
        }
        $child = $this->queryBus->ask(new GetDeviceChildInput($paired->deviceKey, $paired->childId));
        $save = $this->queryBus->ask(new GetSaveInput($paired->deviceKey, $paired->childId))->save;

        $response = new JsonResponse(
            [
                'deviceId' => $paired->deviceId->value,
                'shared' => $paired->shared,
                'child' => DeviceJson::child($child),
                'save' => $save instanceof SaveOutput ? SyncJson::envelope($save) : null,
            ],
            201,
            ['Cache-Control' => 'no-store'],
        );
        $response->headers->setCookie(DeviceCookie::create($paired->deviceKey, $request->isSecure()));

        return $response;
    }
}
