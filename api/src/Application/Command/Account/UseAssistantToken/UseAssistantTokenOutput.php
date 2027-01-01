<?php

declare(strict_types=1);

namespace App\Application\Command\Account\UseAssistantToken;

use App\Application\Bus\Output;
use App\Domain\Account\AdultId;
use App\Domain\Account\AssistantTokenId;

/**
 * L'adulte à qui est le jeton.
 */
final readonly class UseAssistantTokenOutput implements Output
{
    public function __construct(
        public AssistantTokenId $tokenId,
        public AdultId $adultId,
        public string $email,
    ) {
    }
}
