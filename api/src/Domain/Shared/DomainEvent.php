<?php

declare(strict_types=1);

namespace App\Domain\Shared;

/**
 * Un fait du domaine, publié sur le bus d'événements : ses handlers ne tournent qu'une fois la commande enregistrée
 * (EventBus). Un événement est un contrat de message (voir « Messages des workers » dans AGENTS.md).
 */
interface DomainEvent
{
}
