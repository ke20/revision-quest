<?php

declare(strict_types=1);

namespace App\Tests;

/**
 * Une sauvegarde valide contre le schéma ProfileSave du contrat (oas/schemas/profile-save.yaml), avec des objets vides
 * (`worlds`, `packs` d'un autre profil) qui doivent rester des objets.
 */
final class SaveExample
{
    /**
     * @return array<string, mixed>
     */
    public static function data(int $xp = 120): array
    {
        return [
            'createdAt' => 1765100000000,
            'epoch' => 1765100000000,
            'settings' => [
                'pauseEvery' => 0,
                'freeMistakes' => 1,
                'animations' => 'normal',
                'difficulty' => 'normal',
                'playedWorlds' => 'open',
                'seasonal' => 'auto',
                'grade' => 'cm2',
            ],
            'settingsAt' => 1765100000000,
            'state' => [
                'xp' => $xp,
                'packs' => [
                    '5e/anglais/present-simple' => ['worlds' => ['monde-1' => ['stars' => 3, 'accuracy' => 0.85, 'completed' => true]], 'lastPlayed' => 1765100500000],
                    '5e/maths/fractions' => ['worlds' => new \stdClass(), 'lastPlayed' => 1765100400000],
                ],
                'badges' => ['first_win'],
                'translations' => [],
                'days' => ['2026-12-07'],
                'sound' => true,
                'bestCombo' => 4,
                'lastPack' => '5e/anglais/present-simple',
                'correct' => 42,
                'daily' => null,
                'dailyDone' => 0,
            ],
        ];
    }

    public static function json(int $xp = 120): string
    {
        return json_encode(self::data($xp), \JSON_THROW_ON_ERROR | \JSON_UNESCAPED_SLASHES | \JSON_PRESERVE_ZERO_FRACTION);
    }
}
