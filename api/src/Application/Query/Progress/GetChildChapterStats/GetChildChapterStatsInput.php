<?php

declare(strict_types=1);

namespace App\Application\Query\Progress\GetChildChapterStats;

use App\Application\Bus\QueryInput;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;

/**
 * Les chapitres d'un enfant sur les $days derniers jours (null : tout l'historique), pour l'un de ses parents.
 *
 * @implements QueryInput<GetChildChapterStatsOutput>
 */
final readonly class GetChildChapterStatsInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
        public ?int $days = null,
    ) {
    }
}
