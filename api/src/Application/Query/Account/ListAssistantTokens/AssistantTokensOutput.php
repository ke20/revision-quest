<?php

declare(strict_types=1);

namespace App\Application\Query\Account\ListAssistantTokens;

use App\Application\Bus\Output;
use App\Application\Query\Account\AssistantTokenOutput;

final readonly class AssistantTokensOutput implements Output
{
    /**
     * @param list<AssistantTokenOutput> $tokens du plus récent au plus ancien, sans les expirés
     */
    public function __construct(
        public array $tokens,
    ) {
    }
}
