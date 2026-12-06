<?php

declare(strict_types=1);

namespace App\Infrastructure\Messenger;

use App\Application\Bus\EventBus;
use App\Domain\Shared\DomainEvent;
use Symfony\Component\Messenger\MessageBusInterface;
use Symfony\Component\Messenger\Stamp\DispatchAfterCurrentBusStamp;

/**
 * Bus d'événements Messenger (event.bus). Publié pendant une commande, l'événement attend la fin de la commande et de
 * sa transaction (DispatchAfterCurrentBusStamp) : une commande annulée ne publie rien.
 */
final readonly class MessengerEventBus implements EventBus
{
    public function __construct(
        private MessageBusInterface $eventBus,
    ) {
    }

    public function publish(DomainEvent $event): void
    {
        $this->eventBus->dispatch($event, [new DispatchAfterCurrentBusStamp()]);
    }
}
