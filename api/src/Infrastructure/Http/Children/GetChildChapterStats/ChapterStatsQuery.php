<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Children\GetChildChapterStats;

use Symfony\Component\Validator\Constraints as Assert;

/**
 * La chaîne de requête : `days`, la période (7 ou 30 jours ; absente = tout l'historique).
 */
final readonly class ChapterStatsQuery
{
    public const array DAYS = [7, 30];

    public function __construct(
        #[Assert\Choice(choices: self::DAYS, message: 'Période de 7 ou 30 jours.')]
        public ?int $days = null,
    ) {
    }
}
