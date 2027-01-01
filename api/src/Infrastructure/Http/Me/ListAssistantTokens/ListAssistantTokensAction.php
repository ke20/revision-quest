<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Me\ListAssistantTokens;

use App\Application\Bus\QueryBus;
use App\Application\Query\Account\ListAssistantTokens\ListAssistantTokensInput;
use App\Infrastructure\Http\Me\AssistantTokenJson;
use App\Infrastructure\Security\AdultUser;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;

/**
 * GET /api/me/assistant-tokens : les jetons d'assistant en cours, sans leur secret.
 */
#[AsController]
#[IsGranted('ROLE_ADULT')]
final readonly class ListAssistantTokensAction
{
    public function __construct(
        private QueryBus $queryBus,
    ) {
    }

    #[Route('/me/assistant-tokens', name: 'me_assistant_tokens_list', methods: ['GET'])]
    public function __invoke(#[CurrentUser] AdultUser $user): JsonResponse
    {
        $output = $this->queryBus->ask(new ListAssistantTokensInput($user->id()));

        return new JsonResponse(array_map(AssistantTokenJson::of(...), $output->tokens), headers: ['Cache-Control' => 'no-store']);
    }
}
