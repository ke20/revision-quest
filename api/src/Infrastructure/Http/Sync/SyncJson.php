<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Sync;

use App\Application\Query\Sync\SaveOutput;
use App\Infrastructure\Http\JsonDate;

/**
 * Le schéma SaveEnvelope du contrat (oas/schemas/sync.yaml).
 */
final class SyncJson
{
    /**
     * La sauvegarde est décodée en objets : un objet vide reste un objet dans la réponse.
     *
     * @return array{version: int, data: mixed, updatedAt: string}
     */
    public static function envelope(SaveOutput $save): array
    {
        return [
            'version' => $save->version,
            'data' => json_decode($save->data, false, flags: \JSON_THROW_ON_ERROR),
            'updatedAt' => JsonDate::format($save->updatedAt),
        ];
    }

    /**
     * La clé des limites de débit : un enfant sur un appareil (la clé de l'appareil jamais en clair, même dans le cache
     * des compteurs).
     */
    public static function limiterKey(string $deviceKey, string $childId): string
    {
        return hash('sha256', $deviceKey).':'.$childId;
    }
}
