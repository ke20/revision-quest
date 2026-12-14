<?php

declare(strict_types=1);

namespace App\Application\Bus;

use App\Domain\Account\AdultId;

/**
 * La clé de verrou commune aux commandes qui dépendent du rôle d'un adulte ou de ses plafonds (choisir son rôle, créer
 * un enfant, accepter une invitation, créer une classe) : elles passent l'une après l'autre, donc un compte ne finit
 * jamais enseignant avec un enfant ni parent avec une classe.
 */
final class AdultLock
{
    public static function key(AdultId $adultId): string
    {
        return 'adult:'.$adultId->value;
    }
}
