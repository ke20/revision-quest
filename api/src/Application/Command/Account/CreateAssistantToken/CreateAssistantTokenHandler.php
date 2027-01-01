<?php

declare(strict_types=1);

namespace App\Application\Command\Account\CreateAssistantToken;

use App\Application\Bus\CommandHandler;
use App\Domain\Account\AdultRepository;
use App\Domain\Account\AssistantToken;
use App\Domain\Account\AssistantTokenRepository;
use App\Domain\Account\Exception\TooManyAssistantTokensException;
use App\Domain\Account\Role;
use Symfony\Component\Clock\Clock;

/**
 * Un parent ou un enseignant crée un jeton pour son assistant IA : AssistantToken::MAX_PER_ADULT en cours au plus. Un
 * compte sans rôle n'en crée pas, comme pour un chapitre.
 */
final readonly class CreateAssistantTokenHandler implements CommandHandler
{
    public function __construct(
        private AdultRepository $adults,
        private AssistantTokenRepository $tokens,
    ) {
    }

    public function __invoke(CreateAssistantTokenInput $input): CreateAssistantTokenOutput
    {
        $adult = $this->adults->get($input->adultId);
        $adult->requireRole($adult->role() ?? Role::Parent);
        if (\count($this->tokens->findActiveByAdult($adult->id(), Clock::get()->now())) >= AssistantToken::MAX_PER_ADULT) {
            throw TooManyAssistantTokensException::for($adult->id());
        }
        [$token, $secret] = AssistantToken::issue($adult, $input->label);
        $this->tokens->add($token);

        return new CreateAssistantTokenOutput($token->id()->value, $token->label()->value, $secret, $token->createdAt(), $token->expiresAt());
    }
}
