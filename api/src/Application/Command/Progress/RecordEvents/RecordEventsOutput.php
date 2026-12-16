<?php

declare(strict_types=1);

namespace App\Application\Command\Progress\RecordEvents;

use App\Application\Bus\Output;

/**
 * Le nombre d'événements nouveaux, de ceux déjà reçus et de ceux datés d'avant l'enfant (ignorés).
 */
final readonly class RecordEventsOutput implements Output
{
    public function __construct(
        public int $accepted,
        public int $duplicates,
        public int $ignored = 0,
    ) {
    }
}
