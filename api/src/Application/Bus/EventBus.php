<?php

declare(strict_types=1);

namespace App\Application\Bus;

use App\Domain\Shared\DomainEvent;

interface EventBus
{
    /**
     * Publie un événement. Envoyé depuis un handler de commande, il n'est traité qu'après l'enregistrement de la
     * commande (transaction validée) : un échec de ses handlers ne l'annule pas.
     */
    public function publish(DomainEvent $event): void;
}
