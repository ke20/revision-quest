<?php

declare(strict_types=1);

namespace App\Application\Query\Progress\GetChildActivity;

use App\Application\Bus\QueryInput;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;

/**
 * Le temps de jeu par jour d'un enfant sur les $days derniers jours (aujourd'hui compris ; null : tout l'historique),
 * pour l'un de ses parents.
 *
 * @implements QueryInput<GetChildActivityOutput>
 */
final readonly class GetChildActivityInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
        public ?int $days = null,
    ) {
    }
}
