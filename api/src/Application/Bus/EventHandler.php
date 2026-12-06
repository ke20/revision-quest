<?php

declare(strict_types=1);

namespace App\Application\Bus;

/**
 * Marque un handler d'événement. Il expose __invoke(UnEvenement): void ; câblé sur event.bus par services.yaml.
 */
interface EventHandler
{
}
