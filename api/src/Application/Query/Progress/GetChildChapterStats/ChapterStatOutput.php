<?php

declare(strict_types=1);

namespace App\Application\Query\Progress\GetChildChapterStats;

use App\Application\Bus\Output;
use App\Domain\Progress\PackStats;

/**
 * Un chapitre sur la période, et les jours d'avant elle (null : tout l'historique, sans comparaison).
 */
final readonly class ChapterStatOutput implements Output
{
    public function __construct(
        public string $pack,
        public int $mistakes,
        public int $repeatedExercises,
        public int $answered,
        public int $correct,
        public int $seconds,
        public ?PreviousPeriodOutput $previous,
    ) {
    }

    /**
     * @param array<string, PackStats>|null $before les jours d'avant, par chapitre (null : pas de comparaison) ; un
     *                                              chapitre absent compte 0
     */
    public static function of(PackStats $stats, ?array $before): self
    {
        $previous = null;
        if (null !== $before) {
            $old = $before[$stats->pack] ?? new PackStats($stats->pack);
            $previous = new PreviousPeriodOutput($old->mistakes, $old->answered, $old->correct);
        }

        return new self($stats->pack, $stats->mistakes, $stats->repeatedExercises, $stats->answered, $stats->correct, $stats->seconds, $previous);
    }
}
