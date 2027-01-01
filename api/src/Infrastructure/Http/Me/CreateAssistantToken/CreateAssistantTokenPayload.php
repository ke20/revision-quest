<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Me\CreateAssistantToken;

use App\Domain\Account\AssistantTokenLabel;
use App\Infrastructure\Http\ValueObject;

final readonly class CreateAssistantTokenPayload
{
    public function __construct(
        #[ValueObject(AssistantTokenLabel::class)]
        public string $label,
    ) {
    }
}
