<?php

declare(strict_types=1);

namespace App\Tests;

use Symfony\Component\DependencyInjection\ContainerInterface;
use Symfony\Component\Messenger\MessageBusInterface;
use Symfony\Component\Messenger\Stamp\ConsumedByWorkerStamp;
use Symfony\Component\Messenger\Stamp\ReceivedStamp;
use Symfony\Component\Messenger\Transport\Receiver\ReceiverInterface;

/**
 * Traite les messages en attente dans le transport `async`, comme le worker (messenger:consume async) : les tests
 * voient les e-mails envoyés après chaque requête ou commande. Une erreur d'un handler fait échouer le test.
 */
final class MessageWorker
{
    public static function run(ContainerInterface $container): void
    {
        $receiver = self::service($container, 'messenger.transport.async');
        $bus = self::service($container, 'event.bus');
        if (!$receiver instanceof ReceiverInterface || !$bus instanceof MessageBusInterface) {
            throw new \LogicException('Transport async ou bus d\'événements introuvable.');
        }
        while ([] !== $envelopes = [...$receiver->get()]) {
            foreach ($envelopes as $envelope) {
                $bus->dispatch($envelope->with(new ReceivedStamp('async'), new ConsumedByWorkerStamp()));
                $receiver->ack($envelope);
            }
        }
    }

    /**
     * Un service privé, par le conteneur de test.
     */
    private static function service(ContainerInterface $container, string $id): object
    {
        return $container->get($id);
    }
}
