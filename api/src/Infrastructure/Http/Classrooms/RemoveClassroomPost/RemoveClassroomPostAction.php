<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms\RemoveClassroomPost;

use App\Application\Bus\CommandBus;
use App\Application\Command\Classroom\RemoveClassroomPost\RemoveClassroomPostInput;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Device\DeviceId;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * DELETE /api/classrooms/{classroomId}/devices/{deviceId} : retirer un poste de la classe (enseignant).
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class RemoveClassroomPostAction
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    #[Route('/classrooms/{classroomId}/devices/{deviceId}', name: 'classrooms_remove_post', requirements: ['classroomId' => Requirement::UUID_V4, 'deviceId' => Requirement::UUID_V4], methods: ['DELETE'])]
    public function __invoke(ClassroomId $classroomId, DeviceId $deviceId, #[CurrentUser] AdultUser $user): Response
    {
        $this->commandBus->dispatch(new RemoveClassroomPostInput($user->id(), $classroomId, $deviceId));

        return new Response(status: 204);
    }
}
