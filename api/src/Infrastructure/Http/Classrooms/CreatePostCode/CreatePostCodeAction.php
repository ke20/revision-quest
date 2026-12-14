<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Classrooms\CreatePostCode;

use App\Application\Bus\CommandBus;
use App\Application\Command\Device\CreateClassPostCode\CreateClassPostCodeInput;
use App\Domain\Classroom\ClassroomId;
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
 * POST /api/classrooms/{classroomId}/post-codes : un code pour préparer un ordinateur de l'école comme poste de la
 * classe (enseignant ; valable 10 minutes, une seule fois).
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class CreatePostCodeAction
{
    public function __construct(
        private CommandBus $commandBus,
        #[Target('post_code_adult')]
        private RateLimiterFactoryInterface $limiter,
    ) {
    }

    #[Route('/classrooms/{classroomId}/post-codes', name: 'classrooms_create_post_code', requirements: ['classroomId' => Requirement::UUID_V4], methods: ['POST'])]
    public function __invoke(ClassroomId $classroomId, #[CurrentUser] AdultUser $user): JsonResponse
    {
        RateLimit::consume($this->limiter->create($user->id()->value));
        $output = $this->commandBus->dispatch(new CreateClassPostCodeInput($user->id(), $classroomId));

        return new JsonResponse(['code' => $output->code, 'expiresAt' => JsonDate::format($output->expiresAt)], 201, ['Cache-Control' => 'no-store']);
    }
}
