<?php

declare(strict_types=1);

namespace App\Application\Command\Progress\RecordEvents;

use App\Application\Bus\CommandInput;
use App\Domain\Device\DeviceKey;
use App\Domain\Family\ChildId;

/**
 * Un lot d'événements envoyé par le jeu pour un enfant relié à cet appareil.
 *
 * @implements CommandInput<RecordEventsOutput>
 */
final readonly class RecordEventsInput implements CommandInput
{
    /**
     * @param list<EventInput> $events
     */
    public function __construct(
        public DeviceKey $deviceKey,
        public ChildId $childId,
        public array $events,
    ) {
    }
}
