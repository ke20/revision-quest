<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Children\GetChildMistakes;

use App\Infrastructure\Http\Children\GetChildChapterStats\ChapterStatsQuery;
use Symfony\Component\Validator\Constraints as Assert;

/**
 * La chaîne de requête : le chapitre (`pack`), la période (`days`) et la suite des erreurs (`before`).
 */
final readonly class MistakesQuery
{
    public function __construct(
        #[Assert\NotBlank(message: 'Le chapitre est obligatoire.')]
        #[Assert\Regex(pattern: '#^[a-z0-9-]{1,30}/[a-z0-9-]{1,30}/[a-z0-9-]{1,60}(/[a-z0-9-]{1,30})?$#', message: 'Chemin de chapitre attendu (4e/anglais/present-simple).')]
        public string $pack = '',
        #[Assert\Choice(choices: ChapterStatsQuery::DAYS, message: 'Période de 7 ou 30 jours.')]
        public ?int $days = null,
        public ?\DateTimeImmutable $before = null,
    ) {
    }
}
