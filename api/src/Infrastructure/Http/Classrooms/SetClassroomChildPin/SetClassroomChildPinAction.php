<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms\SetClassroomChildPin;

use App\Application\Bus\CommandBus;
use App\Application\Command\Classroom\SetClassroomChildPin\SetClassroomChildPinInput;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Family\ChildId;
use App\Infrastructure\Http\JsonPayload;
use App\Infrastructure\Http\RateLimit;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\DependencyInjection\Attribute\Target;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\RateLimiter\RateLimiterFactoryInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * PUT /api/classrooms/{classroomId}/children/{childId}/pin : l'enseignant choisit un nouveau code avec un élève (code
 * oublié, élève bloqué) ; ses parents sont prévenus par e-mail, d'où une limite par enseignant et par élève.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class SetClassroomChildPinAction
{
    public function __construct(
        private CommandBus $commandBus,
        #[Target('classroom_pin_adult_child')]
        private RateLimiterFactoryInterface $limiter,
    ) {
    }

    #[Route('/classrooms/{classroomId}/children/{childId}/pin', name: 'classrooms_set_child_pin', requirements: ['classroomId' => Requirement::UUID_V4, 'childId' => Requirement::UUID_V4], methods: ['PUT'])]
    public function __invoke(ClassroomId $classroomId, ChildId $childId, #[CurrentUser] AdultUser $user, #[JsonPayload] SetClassroomChildPinPayload $payload): Response
    {
        RateLimit::consume($this->limiter->create($user->id()->value.':'.$childId->value));
        $this->commandBus->dispatch(new SetClassroomChildPinInput($user->id(), $classroomId, $childId, $payload->pin));

        return new Response(status: 204);
    }
}
