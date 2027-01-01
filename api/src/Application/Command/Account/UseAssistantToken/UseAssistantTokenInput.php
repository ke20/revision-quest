<?php

declare(strict_types=1);

namespace App\Application\Command\Account\UseAssistantToken;

use App\Application\Bus\CommandInput;

/**
 * Une requête de l'assistant avec ce jeton.
 *
 * @implements CommandInput<UseAssistantTokenOutput>
 */
final readonly class UseAssistantTokenInput implements CommandInput
{
    public function __construct(
        #[\SensitiveParameter]
        public string $token,
    ) {
    }
}
