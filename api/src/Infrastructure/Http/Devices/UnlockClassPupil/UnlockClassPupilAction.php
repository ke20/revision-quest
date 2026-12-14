<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Devices\UnlockClassPupil;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Device\UnlockClassPupil\UnlockClassPupilInput;
use App\Application\Query\Device\GetDeviceChild\GetDeviceChildInput;
use App\Application\Query\Sync\GetSave\GetSaveInput;
use App\Application\Query\Sync\SaveOutput;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Device\DeviceId;
use App\Domain\Family\ChildId;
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
use Symfony\Component\Routing\Requirement\Requirement;

/**
 * POST /api/devices/me/classrooms/{classroomId}/children/{childId}/unlock : sur un poste de classe, l'élève choisit
 * son nom et tape son code ; il est relié par la classe et déverrouillé. Rend aussi la copie du serveur, que le jeu
 * fusionne avec la sienne (comme une liaison).
 */
#[AsController]
final readonly class UnlockClassPupilAction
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

    #[Route('/devices/me/classrooms/{classroomId}/children/{childId}/unlock', name: 'devices_unlock_class_pupil', requirements: ['classroomId' => Requirement::UUID_V4, 'childId' => Requirement::UUID_V4], methods: ['POST'])]
    public function __invoke(ClassroomId $classroomId, ChildId $childId, Request $request, #[JsonPayload] UnlockClassPupilPayload $payload): JsonResponse
    {
        $key = DeviceCookie::requiredKey($request);
        // la clé de l'appareil n'est jamais gardée en clair, même dans le cache des compteurs
        RateLimit::consume($this->ipLimiter->create(RateLimit::clientKey($request)), $this->deviceLimiter->create(hash('sha256', $key->value)));
        $output = $this->commandBus->dispatch(new UnlockClassPupilInput($key, $classroomId, $childId, $payload->pin));
        if (!$output->deviceId instanceof DeviceId) {
            return Problem::of(ProblemType::WrongPin, ['attemptsLeft' => $output->attemptsLeft]);
        }
        $child = $this->queryBus->ask(new GetDeviceChildInput($key, $childId));
        $save = $this->queryBus->ask(new GetSaveInput($key, $childId))->save;

        return new JsonResponse(
            [
                'deviceId' => $output->deviceId->value,
                'shared' => $output->shared,
                'child' => DeviceJson::child($child),
                'save' => $save instanceof SaveOutput ? SyncJson::envelope($save) : null,
            ],
            headers: ['Cache-Control' => 'no-store'],
        );
    }
}
