<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Invitations\InviteGuardian;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Application\Command\Family\InviteGuardian\InviteGuardianInput;
use App\Application\Query\Family\ListChildInvitations\InvitationOutput;
use App\Application\Query\Family\ListChildInvitations\ListChildInvitationsInput;
use App\Domain\Family\ChildId;
use App\Domain\Shared\Email;
use App\Infrastructure\Http\Invitations\InvitationJson;
use App\Infrastructure\Http\JsonPayload;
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
 * POST /api/children/{childId}/invitations : inviter un autre parent (un e-mail part à l'adresse invitée).
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class InviteGuardianAction
{
    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
        #[Target('invitation_adult')]
        private RateLimiterFactoryInterface $adultLimiter,
        #[Target('invitation_email')]
        private RateLimiterFactoryInterface $emailLimiter,
    ) {
    }

    #[Route('/children/{childId}/invitations', name: 'invitations_create', requirements: ['childId' => Requirement::UUID_V4], methods: ['POST'])]
    public function __invoke(ChildId $childId, #[CurrentUser] AdultUser $user, #[JsonPayload] InviteGuardianPayload $payload): JsonResponse
    {
        $email = Email::fromString($payload->email);
        // l'e-mail n'est jamais gardé en clair, même dans le cache des compteurs
        RateLimit::consume($this->adultLimiter->create($user->id()->value), $this->emailLimiter->create(hash('sha256', $email->value)));
        $id = $this->commandBus->dispatch(new InviteGuardianInput($user->id(), $childId, $email))->invitationId;
        $invitations = $this->queryBus->ask(new ListChildInvitationsInput($user->id(), $childId))->invitations;
        $invitation = array_find($invitations, static fn (InvitationOutput $invitation): bool => $invitation->id === $id->value);
        \assert($invitation instanceof InvitationOutput);

        return new JsonResponse(InvitationJson::of($invitation), 201, ['Cache-Control' => 'no-store']);
    }
}
