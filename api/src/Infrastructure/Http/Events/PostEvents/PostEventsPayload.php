<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Events\PostEvents;

use Symfony\Component\Validator\Constraints as Assert;

/**
 * La forme de la requête ; chaque événement est vérifié ensuite contre le schéma EventBatch (ContractSchema), sur le
 * JSON reçu décodé en objets.
 */
final readonly class PostEventsPayload
{
    /**
     * @param array<mixed> $events
     */
    public function __construct(
        #[Assert\Count(min: 1, max: 100)]
        public array $events,
    ) {
    }
}
