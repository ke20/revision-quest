<?php

declare(strict_types=1);

namespace App\Application\Query\Progress\GetChildProgress;

use App\Application\Bus\QueryInput;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;

/**
 * Le suivi d'un enfant pour l'un de ses parents. $before : la suite des erreurs, celles d'avant cette date.
 *
 * @implements QueryInput<GetChildProgressOutput>
 */
final readonly class GetChildProgressInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
        public ?\DateTimeImmutable $before = null,
    ) {
    }
}
