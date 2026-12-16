<?php

declare(strict_types=1);

namespace App\Application\Command\Grade;

use App\Domain\Family\ChildId;

/**
 * La clé de verrou des commandes qui changent les notes d'un enfant : elles passent l'une après l'autre, donc deux
 * saisies en même temps ne dépassent pas Grade::MAX_PER_YEAR, et un changement de découpage ne croise pas une moyenne
 * du bulletin saisie au même moment.
 */
final class GradesLock
{
    public static function key(ChildId $childId): string
    {
        return 'grades:'.$childId->value;
    }
}
