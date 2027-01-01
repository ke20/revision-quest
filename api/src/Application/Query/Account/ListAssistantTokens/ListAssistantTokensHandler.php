<?php

declare(strict_types=1);

namespace App\Application\Query\Account\ListAssistantTokens;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Account\AssistantTokenOutput;
use App\Domain\Account\AssistantTokenRepository;
use Symfony\Component\Clock\Clock;

final readonly class ListAssistantTokensHandler implements QueryHandler
{
    public function __construct(
        private AssistantTokenRepository $tokens,
    ) {
    }

    public function __invoke(ListAssistantTokensInput $input): AssistantTokensOutput
    {
        return new AssistantTokensOutput(array_map(AssistantTokenOutput::of(...), $this->tokens->findActiveByAdult($input->adultId, Clock::get()->now())));
    }
}
