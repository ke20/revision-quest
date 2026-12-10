<?php

declare(strict_types=1);

namespace App\Application\Query\Progress\GetChildChapterStats;

use App\Application\Bus\Output;
use App\Domain\Progress\PackStats;

final readonly class GetChildChapterStatsOutput implements Output
{
    /**
     * @param list<PackStats> $chapters les chapitres de la période
     * @param array<string, PackStats>|null $previous la période d'avant, par chapitre (null : tout l'historique)
     */
    public function __construct(
        public ?int $days,
        public array $chapters,
        public ?array $previous,
    ) {
    }
}
