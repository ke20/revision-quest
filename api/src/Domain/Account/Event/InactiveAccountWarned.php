<?php

declare(strict_types=1);

namespace App\Domain\Account\Event;

use App\Domain\Shared\DomainEvent;

/**
 * Un compte sans connexion depuis longtemps est averti de sa suppression.
 */
final readonly class InactiveAccountWarned implements DomainEvent
{
    public function __construct(
        public string $adultId,
        /** La date de suppression annoncée (ISO 8601). */
        public string $deletionAt,
        public bool $last,
    ) {
    }
}
