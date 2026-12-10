<?php

declare(strict_types=1);

namespace App\Application\Command\Progress\RecordEvents;

use App\Domain\Progress\EventId;
use App\Domain\Progress\EventType;

/**
 * Un événement du lot : une erreur ($exercise, $given) ou une session ($world, $seconds, $answered, $correct).
 */
final readonly class EventInput
{
    private function __construct(
        public EventId $id,
        public EventType $type,
        public \DateTimeImmutable $occurredAt,
        public string $pack,
        public ?string $exercise,
        public ?string $given,
        public ?string $world,
        public ?int $seconds,
        public ?int $answered = null,
        public ?int $correct = null,
    ) {
    }

    public static function mistake(EventId $id, \DateTimeImmutable $occurredAt, string $pack, string $exercise, string $given): self
    {
        return new self($id, EventType::Mistake, $occurredAt, $pack, $exercise, $given, null, null);
    }

    public static function session(EventId $id, \DateTimeImmutable $occurredAt, string $pack, string $world, int $seconds, ?int $answered = null, ?int $correct = null): self
    {
        return new self($id, EventType::Session, $occurredAt, $pack, null, null, $world, $seconds, $answered, $correct);
    }
}
