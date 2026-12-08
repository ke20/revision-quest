<?php

declare(strict_types=1);

namespace App\Domain\Progress;

use App\Domain\Shared\EntityId;

/**
 * L'id d'un événement, créé par le jeu (et non par l'entité) : un envoi rejoué garde le même id et ne crée pas de
 * doublon.
 */
final readonly class EventId extends EntityId
{
}
