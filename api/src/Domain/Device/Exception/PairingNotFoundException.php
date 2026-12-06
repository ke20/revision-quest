<?php

declare(strict_types=1);

namespace App\Domain\Device\Exception;

/**
 * Code de liaison ou carte inconnu, expiré, déjà utilisé ou remplacé (même erreur dans tous les cas).
 */
final class PairingNotFoundException extends \DomainException
{
    public static function create(): self
    {
        return new self('Unknown, expired or used pairing code or login card.');
    }
}
