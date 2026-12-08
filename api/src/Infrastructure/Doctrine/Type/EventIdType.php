<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Progress\EventId;

/**
 * EventId en colonne UUID. Nom à utiliser dans les attributs du domaine : 'event_id'.
 */
final class EventIdType extends EntityIdType
{
    protected function fromString(string $value): EventId
    {
        return EventId::fromString($value);
    }
}
