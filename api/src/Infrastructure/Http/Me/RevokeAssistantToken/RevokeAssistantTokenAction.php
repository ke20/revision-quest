<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Me\RevokeAssistantToken;

use App\Application\Bus\CommandBus;
use App\Application\Command\Account\RevokeAssistantToken\RevokeAssistantTokenInput;
use App\Domain\Account\AssistantTokenId;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Requirement\Requirement;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * DELETE /api/me/assistant-tokens/{tokenId} : révoquer un de ses jetons d'assistant.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class RevokeAssistantTokenAction
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    #[Route('/me/assistant-tokens/{tokenId}', name: 'me_assistant_tokens_revoke', requirements: ['tokenId' => Requirement::UUID_V4], methods: ['DELETE'])]
    public function __invoke(AssistantTokenId $tokenId, #[CurrentUser] AdultUser $user): Response
    {
        $this->commandBus->dispatch(new RevokeAssistantTokenInput($user->id(), $tokenId));

        return new Response(status: 204);
    }
}
