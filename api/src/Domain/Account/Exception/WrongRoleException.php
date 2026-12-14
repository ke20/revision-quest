<?php

declare(strict_types=1);

namespace App\Domain\Account\Exception;

use App\Domain\Account\AdultId;
use App\Domain\Account\Role;

/**
 * Une action réservée à un rôle (créer un enfant : parent ; créer une classe : enseignant), demandée par un compte qui
 * a l'autre rôle ou pas encore de rôle.
 */
final class WrongRoleException extends \DomainException
{
    public static function of(AdultId $adultId, Role $required): self
    {
        return new self(\sprintf('Adult "%s" is not a %s.', $adultId, $required->value));
    }
}
