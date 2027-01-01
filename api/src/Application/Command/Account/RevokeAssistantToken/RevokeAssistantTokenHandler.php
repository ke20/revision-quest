<?php

declare(strict_types=1);

namespace App\Application\Command\Account\RevokeAssistantToken;

use App\Application\Bus\CommandHandler;
use App\Domain\Account\AssistantTokenRepository;
use App\Domain\Account\Exception\AssistantTokenNotFoundException;

/**
 * Supprime un jeton de l'adulte : il ne sert plus, dès la requête suivante de l'assistant.
 */
final readonly class RevokeAssistantTokenHandler implements CommandHandler
{
    public function __construct(
        private AssistantTokenRepository $tokens,
    ) {
    }

    /**
     * @throws AssistantTokenNotFoundException
     */
    public function __invoke(RevokeAssistantTokenInput $input): RevokeAssistantTokenOutput
    {
        $this->tokens->remove($this->tokens->getForAdult($input->tokenId, $input->adultId));

        return new RevokeAssistantTokenOutput();
    }
}
