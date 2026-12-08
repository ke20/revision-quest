<?php

declare(strict_types=1);

namespace App\Application\Command\Progress\RecordEvents;

use App\Application\Bus\Output;

/**
 * Le nombre d'événements nouveaux, et de ceux déjà reçus (ignorés).
 */
final readonly class RecordEventsOutput implements Output
{
    public function __construct(
        public int $accepted,
        public int $duplicates,
    ) {
    }
}
