<?php

declare(strict_types=1);

namespace App\Application\Query\Account\ListAssistantTokens;

use App\Application\Bus\QueryInput;
use App\Domain\Account\AdultId;

/**
 * @implements QueryInput<AssistantTokensOutput>
 */
final readonly class ListAssistantTokensInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
    ) {
    }
}
