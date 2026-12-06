<?php

declare(strict_types=1);

namespace App\Domain\Family\Exception;

/**
 * Le code choisi ne suit pas les règles de son type (PinKind) ; le message, en français, est montré à l'enfant.
 */
final class InvalidPinException extends \InvalidArgumentException
{
    public static function because(string $message): self
    {
        return new self($message);
    }
}
