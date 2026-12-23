<?php

declare(strict_types=1);

namespace App\Domain\Course\Exception;

/**
 * Un chapitre ou des destinataires qui ne suivent pas les règles ; refusé comme un champ invalide.
 */
final class InvalidCourseException extends \DomainException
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
