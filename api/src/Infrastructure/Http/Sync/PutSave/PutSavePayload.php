<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Sync\PutSave;

use Symfony\Component\Validator\Constraints as Assert;

/**
 * La forme de la requête ; `data` est vérifiée ensuite contre le schéma ProfileSave (ProfileSaveSchema), sur le JSON
 * reçu décodé en objets.
 */
final readonly class PutSavePayload
{
    /**
     * @param array<mixed> $data
     */
    public function __construct(
        #[Assert\PositiveOrZero]
        public int $baseVersion,
        public array $data,
    ) {
    }
}
