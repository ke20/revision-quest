<?php

declare(strict_types=1);

namespace App\Domain\Account\Exception;

use App\Domain\Account\AdultId;
use App\Domain\Account\AssistantToken;

/**
 * L'adulte a déjà AssistantToken::MAX_PER_ADULT jetons en cours.
 */
final class TooManyAssistantTokensException extends \DomainException
{
    public static function for(AdultId $adultId): self
    {
        return new self(\sprintf('Adult "%s" already has %d assistant tokens.', $adultId, AssistantToken::MAX_PER_ADULT));
    }
}
