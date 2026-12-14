<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\GetClassroomChildChapterStats;

use App\Application\Bus\Output;
use App\Application\Query\Progress\ChapterStatOutput;

final readonly class GetClassroomChildChapterStatsOutput implements Output
{
    /**
     * @param list<ChapterStatOutput> $chapters les chapitres de la période, avec les jours d'avant s'ils suivent tous le
     *                                          rattachement
     */
    public function __construct(
        public ?int $days,
        public array $chapters,
    ) {
    }
}
