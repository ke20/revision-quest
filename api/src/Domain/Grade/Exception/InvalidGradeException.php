<?php

declare(strict_types=1);

namespace App\Domain\Grade\Exception;

/**
 * Une note, une moyenne ou une période refusée : le champ en cause et un message en français, montré au parent.
 */
final class InvalidGradeException extends \DomainException
{
    private function __construct(
        public readonly string $field,
        string $message,
    ) {
        parent::__construct($message);
    }

    public static function field(string $field, string $message): self
    {
        return new self($field, $message);
    }
}
