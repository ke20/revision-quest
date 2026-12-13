<?php

declare(strict_types=1);

namespace App\Domain\Family\Event;

use App\Domain\Shared\DomainEvent;

/**
 * Un adulte a accepté une invitation : il est maintenant parent de l'enfant.
 */
final readonly class GuardianJoined implements DomainEvent
{
    public function __construct(
        public string $childId,
        public string $adultId,
    ) {
    }
}
