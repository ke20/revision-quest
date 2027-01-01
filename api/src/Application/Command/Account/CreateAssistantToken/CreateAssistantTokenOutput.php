<?php

declare(strict_types=1);

namespace App\Application\Command\Account\CreateAssistantToken;

use App\Application\Bus\Output;

/**
 * Le jeton en clair : il n'est montré qu'ici.
 */
final readonly class CreateAssistantTokenOutput implements Output
{
    public function __construct(
        public string $id,
        public string $label,
        public string $token,
        public \DateTimeImmutable $createdAt,
        public \DateTimeImmutable $expiresAt,
    ) {
    }
}
