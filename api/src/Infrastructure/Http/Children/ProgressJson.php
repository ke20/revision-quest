<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Children;

use App\Application\Query\Progress\ChapterStatOutput;
use App\Application\Query\Progress\PreviousPeriodOutput;
use App\Application\Query\Progress\WorldRecordOutput;
use App\Infrastructure\Http\JsonDate;

/**
 * Les parties des schémas du suivi (oas/schemas/progress.yaml) partagées par plusieurs réponses (parent, enseignant,
 * export).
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
     * @return array{pack: string, mistakes: int, repeatedExercises: int, answered: int, correct: int, seconds: int, previous: array{mistakes: int, answered: int, correct: int}|null}
     */
    public static function chapterStat(ChapterStatOutput $chapter): array
    {
        return [
            'pack' => $chapter->pack,
            'mistakes' => $chapter->mistakes,
            'repeatedExercises' => $chapter->repeatedExercises,
            'answered' => $chapter->answered,
            'correct' => $chapter->correct,
            'seconds' => $chapter->seconds,
            'previous' => $chapter->previous instanceof PreviousPeriodOutput ? [
                'mistakes' => $chapter->previous->mistakes,
                'answered' => $chapter->previous->answered,
                'correct' => $chapter->previous->correct,
            ] : null,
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
