<?php

declare(strict_types=1);

namespace App\Application\Query\Progress\GetChildMistakes;

use App\Application\Bus\QueryInput;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;

/**
 * Les erreurs d'un chapitre sur les $days derniers jours (null : tout l'historique), par pages : $before, celles
 * d'avant cette date.
 *
 * @implements QueryInput<GetChildMistakesOutput>
 */
final readonly class GetChildMistakesInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
        public string $pack,
        public ?int $days = null,
        public ?\DateTimeImmutable $before = null,
    ) {
    }
}
