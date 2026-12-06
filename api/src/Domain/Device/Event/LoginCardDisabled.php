<?php

declare(strict_types=1);

namespace App\Domain\Device\Event;

use App\Domain\Shared\DomainEvent;

/**
 * La carte de connexion d'un enfant a été désactivée après des codes faux de suite (sans doute perdue ou prise).
 */
final readonly class LoginCardDisabled implements DomainEvent
{
    public function __construct(
        public string $childId,
    ) {
    }
}
