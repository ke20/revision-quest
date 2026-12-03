<?php

declare(strict_types=1);

namespace App\Domain\Family\Exception;

use App\Domain\Account\AdultId;

/**
 * Un adulte doit accepter la politique de confidentialité avant de suivre un enfant.
 */
final class PrivacyNotAcceptedException extends \DomainException
{
    public static function forAdult(AdultId $id): self
    {
        return new self(\sprintf('Adult "%s" has not accepted the privacy policy.', $id));
    }
}
