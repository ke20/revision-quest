<?php

declare(strict_types=1);

namespace App\Application\Query\Progress;

use App\Application\Bus\Output;
use App\Domain\Progress\ChildEvent;

/**
 * Un événement reçu : une erreur ($exercise, $given) ou une session ($world, $seconds, $answered, $correct).
 */
final readonly class EventOutput implements Output
{
    public function __construct(
        public string $id,
        public string $type,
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

    public static function of(ChildEvent $event): self
    {
        return new self($event->id()->value, $event->type()->value, $event->occurredAt(), $event->pack(), $event->exercise(), $event->given(), $event->world(), $event->seconds(), $event->answered(), $event->correct());
    }
}
