<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Children\CancelChildDeletion;

use App\Application\Bus\CommandBus;
use App\Application\Command\Family\CancelChildDeletion\CancelChildDeletionInput;
use App\Domain\Family\ChildId;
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
 * POST /api/children/{childId}/deletion/cancel : s'opposer à la suppression en attente.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class CancelChildDeletionAction
{
    public function __construct(
        private CommandBus $commandBus,
        #[Target('child_deletion_adult_child')]
        private RateLimiterFactoryInterface $limiter,
    ) {
    }

    #[Route('/children/{childId}/deletion/cancel', name: 'children_deletion_cancel', requirements: ['childId' => Requirement::UUID_V4], methods: ['POST'])]
    public function __invoke(ChildId $childId, #[CurrentUser] AdultUser $user): Response
    {
        RateLimit::consume($this->limiter->create($user->id()->value.':'.$childId->value));
        $this->commandBus->dispatch(new CancelChildDeletionInput($user->id(), $childId));

        return new Response(status: 204);
    }
}
