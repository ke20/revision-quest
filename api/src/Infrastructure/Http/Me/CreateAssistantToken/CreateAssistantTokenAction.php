<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Me\CreateAssistantToken;

use App\Application\Bus\CommandBus;
use App\Application\Command\Account\CreateAssistantToken\CreateAssistantTokenInput;
use App\Domain\Account\AssistantTokenLabel;
use App\Infrastructure\Http\JsonPayload;
use App\Infrastructure\Http\Me\AssistantTokenJson;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * POST /api/me/assistant-tokens : un jeton pour l'assistant IA de l'adulte, rendu en clair cette seule fois.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class CreateAssistantTokenAction
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    #[Route('/me/assistant-tokens', name: 'me_assistant_tokens_create', methods: ['POST'])]
    public function __invoke(#[CurrentUser] AdultUser $user, #[JsonPayload] CreateAssistantTokenPayload $payload): JsonResponse
    {
        $output = $this->commandBus->dispatch(new CreateAssistantTokenInput($user->id(), AssistantTokenLabel::fromString($payload->label)));

        return new JsonResponse(AssistantTokenJson::created($output), 201, ['Cache-Control' => 'no-store']);
    }
}
