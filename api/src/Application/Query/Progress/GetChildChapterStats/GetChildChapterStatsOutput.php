<?php

declare(strict_types=1);

namespace App\Application\Query\Progress\GetChildChapterStats;

use App\Application\Bus\Output;
use App\Application\Query\Progress\ChapterStatOutput;

final readonly class GetChildChapterStatsOutput implements Output
{
    /**
     * @param list<ChapterStatOutput> $chapters les chapitres de la période, chacun avec les jours d'avant
     */
    public function __construct(
        public ?int $days,
        public array $chapters,
    ) {
    }
}
