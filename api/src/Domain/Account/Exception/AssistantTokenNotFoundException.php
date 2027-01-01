<?php

declare(strict_types=1);

namespace App\Domain\Account\Exception;

use App\Domain\Account\AssistantTokenId;

/**
 * Le jeton d'assistant n'existe pas, n'est pas à cet adulte, a expiré ou a été révoqué.
 */
final class AssistantTokenNotFoundException extends \DomainException
{
    public static function withId(AssistantTokenId $id): self
    {
        return new self(\sprintf('Assistant token "%s" not found.', $id));
    }

    public static function forSecret(): self
    {
        return new self('Assistant token not found.');
    }
}
