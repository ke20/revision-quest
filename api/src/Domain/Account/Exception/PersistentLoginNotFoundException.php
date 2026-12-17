<?php

declare(strict_types=1);

namespace App\Domain\Account\Exception;

/**
 * Aucune connexion gardée pour cette série : déconnexion, compte supprimé, purge, ou cookie inventé.
 */
final class PersistentLoginNotFoundException extends \DomainException
{
    public static function create(): self
    {
        return new self('Persistent login not found.');
    }
}
