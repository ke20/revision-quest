<?php

declare(strict_types=1);

namespace App\Application\Command\Account\RevokeAssistantToken;

use App\Application\Bus\CommandInput;
use App\Domain\Account\AdultId;
use App\Domain\Account\AssistantTokenId;

/**
 * @implements CommandInput<RevokeAssistantTokenOutput>
 */
final readonly class RevokeAssistantTokenInput implements CommandInput
{
    public function __construct(
        public AdultId $adultId,
        public AssistantTokenId $tokenId,
    ) {
    }
}
