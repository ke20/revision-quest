<?php

declare(strict_types=1);

namespace App\Application\Query\Progress\GetChildChapterStats;

use App\Application\Bus\Output;

/**
 * Un chapitre pendant les jours d'avant la période, pour la tendance.
 */
final readonly class PreviousPeriodOutput implements Output
{
    public function __construct(
        public int $mistakes,
        public int $answered,
        public int $correct,
    ) {
    }
}
