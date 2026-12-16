<?php

declare(strict_types=1);

namespace App\Infrastructure\Messenger;

use App\Application\Bus\EventBus;
use App\Domain\Shared\DomainEvent;
use Symfony\Component\Messenger\MessageBusInterface;

/**
 * Bus d'événements Messenger (event.bus). L'événement part dans le transport `async` (table de la base), dans la
 * transaction de la commande qui le publie : une commande annulée ne publie rien. Le worker le traite ensuite.
 */
final readonly class MessengerEventBus implements EventBus
{
    public function __construct(
        private MessageBusInterface $eventBus,
    ) {
    }

    public function publish(DomainEvent $event): void
    {
        $this->eventBus->dispatch($event);
    }
}
