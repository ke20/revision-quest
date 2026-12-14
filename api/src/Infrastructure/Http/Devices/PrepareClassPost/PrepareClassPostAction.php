<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Devices\PrepareClassPost;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Device\PrepareClassPost\PrepareClassPostInput;
use App\Application\Query\Device\ListDeviceClassrooms\DeviceClassroomOutput;
use App\Application\Query\Device\ListDeviceClassrooms\ListDeviceClassroomsInput;
use App\Domain\Device\DeviceLabel;
use App\Infrastructure\Http\DeviceCookie;
use App\Infrastructure\Http\Devices\DeviceJson;
use App\Infrastructure\Http\JsonPayload;
use App\Infrastructure\Http\RateLimit;
use Symfony\Component\DependencyInjection\Attribute\Target;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\RateLimiter\RateLimiterFactoryInterface;
use Symfony\Component\Routing\Attribute\Route;

/**
 * POST /api/devices/class-posts : prépare cet ordinateur comme poste d'une classe, avec le code de poste de
 * l'enseignant, et pose (ou repose) le cookie rq_device. Rend la classe ajoutée et la liste de ses élèves.
 */
#[AsController]
final readonly class PrepareClassPostAction
{
    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
        #[Target('device_pairing_ip')]
        private RateLimiterFactoryInterface $limiter,
    ) {
    }

    #[Route('/devices/class-posts', name: 'devices_prepare_class_post', methods: ['POST'])]
    public function __invoke(Request $request, #[JsonPayload] PrepareClassPostPayload $payload): JsonResponse
    {
        RateLimit::consume($this->limiter->create(RateLimit::clientKey($request)));
        $label = isset($payload->label) ? DeviceLabel::fromString($payload->label) : null;
        $post = $this->commandBus->dispatch(new PrepareClassPostInput($payload->postCode, DeviceCookie::key($request), $label));
        $classrooms = $this->queryBus->ask(new ListDeviceClassroomsInput($post->deviceKey))->classrooms;
        $classroom = array_find($classrooms, static fn (DeviceClassroomOutput $one): bool => $one->id === $post->classroomId->value)
            ?? throw new \LogicException('The prepared post does not carry its classroom.');

        $response = new JsonResponse(
            ['deviceId' => $post->deviceId->value, 'classroom' => DeviceJson::classroom($classroom)],
            201,
            ['Cache-Control' => 'no-store'],
        );
        $response->headers->setCookie(DeviceCookie::create($post->deviceKey, $request->isSecure()));

        return $response;
    }
}
