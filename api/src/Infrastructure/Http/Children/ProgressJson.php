<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Children;

use App\Application\Query\Progress\WorldRecordOutput;
use App\Infrastructure\Http\JsonDate;

/**
 * Les parties du schéma ChildProgress du contrat (oas/schemas/progress.yaml) partagées avec l'export.
 */
final class ProgressJson
{
    /**
     * @return array{pack: string, world: string, stars: int, accuracy: float, completed: bool, firstCompletedAt: ?string, updatedAt: string}
     */
    public static function world(WorldRecordOutput $world): array
    {
        return [
            'pack' => $world->pack,
            'world' => $world->world,
            'stars' => $world->stars,
            'accuracy' => $world->accuracy,
            'completed' => $world->completed,
            'firstCompletedAt' => JsonDate::formatOrNull($world->firstCompletedAt),
            'updatedAt' => JsonDate::format($world->updatedAt),
        ];
    }

    /**
     * @param array<string, int> $playTime secondes par jour
     *
     * @return list<array{day: string, seconds: int}>
     */
    public static function playTime(array $playTime): array
    {
        $days = [];
        foreach ($playTime as $day => $seconds) {
            $days[] = ['day' => (string) $day, 'seconds' => $seconds];
        }

        return $days;
    }
}
