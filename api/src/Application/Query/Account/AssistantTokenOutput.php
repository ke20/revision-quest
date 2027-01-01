<?php

declare(strict_types=1);

namespace App\Application\Query\Account;

use App\Application\Bus\Output;
use App\Domain\Account\AssistantToken;

/**
 * Un jeton d'assistant, sans son secret.
 */
final readonly class AssistantTokenOutput implements Output
{
    public function __construct(
        public string $id,
        public string $label,
        public \DateTimeImmutable $createdAt,
        public \DateTimeImmutable $expiresAt,
        public ?\DateTimeImmutable $lastUsedAt,
    ) {
    }

    public static function of(AssistantToken $token): self
    {
        return new self($token->id()->value, $token->label()->value, $token->createdAt(), $token->expiresAt(), $token->lastUsedAt());
    }
}
