<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Events;

use App\Application\Query\Progress\EventOutput;
use App\Domain\Progress\EventType;
use App\Infrastructure\Http\JsonDate;

/**
 * Les schémas MistakeEvent et SessionEvent du contrat (oas/schemas/event.yaml).
 */
final class EventJson
{
    /**
     * @return array<string, int|string|null>
     */
    public static function of(EventOutput $event): array
    {
        $json = ['id' => $event->id, 'type' => $event->type, 'at' => JsonDate::format($event->occurredAt), 'pack' => $event->pack];

        if (EventType::Mistake->value === $event->type) {
            return $json + ['exercise' => $event->exercise, 'given' => $event->given];
        }
        $json += ['world' => $event->world, 'seconds' => $event->seconds];

        // une session d'un jeu qui ne comptait pas les exercices : ni l'un ni l'autre
        return null === $event->answered ? $json : $json + ['answered' => $event->answered, 'correct' => $event->correct];
    }
}
