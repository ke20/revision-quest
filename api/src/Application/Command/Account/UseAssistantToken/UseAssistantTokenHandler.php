<?php

declare(strict_types=1);

namespace App\Application\Command\Account\UseAssistantToken;

use App\Application\Bus\CommandHandler;
use App\Domain\Account\AssistantToken;
use App\Domain\Account\AssistantTokenRepository;
use App\Domain\Account\Exception\AssistantTokenNotFoundException;
use Symfony\Component\Clock\Clock;

/**
 * Reconnaît un jeton d'assistant par son empreinte SHA-256 et note son usage (au plus une fois par heure). Un jeton
 * mal formé, inconnu (révoqué, compte supprimé) ou expiré est refusé.
 */
final readonly class UseAssistantTokenHandler implements CommandHandler
{
    public function __construct(
        private AssistantTokenRepository $tokens,
    ) {
    }

    /**
     * @throws AssistantTokenNotFoundException
     */
    public function __invoke(UseAssistantTokenInput $input): UseAssistantTokenOutput
    {
        $token = AssistantToken::looksLikeToken($input->token) ? $this->tokens->findByHash(AssistantToken::hashOf($input->token)) : null;
        if (!$token instanceof AssistantToken || $token->isExpired(Clock::get()->now())) {
            throw AssistantTokenNotFoundException::forSecret();
        }
        $token->recordUse();
        $adult = $token->adult();

        return new UseAssistantTokenOutput($token->id(), $adult->id(), $adult->email()->value);
    }
}
