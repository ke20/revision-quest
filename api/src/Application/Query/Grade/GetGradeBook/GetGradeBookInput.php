<?php

declare(strict_types=1);

namespace App\Application\Query\Grade\GetGradeBook;

use App\Application\Bus\QueryInput;
use App\Application\Query\Grade\GradeBookOutput;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;
use App\Domain\Grade\SchoolYear;

/**
 * Les notes d'un enfant pour l'un de ses parents. $year null : l'année scolaire en cours.
 *
 * @implements QueryInput<GradeBookOutput>
 */
final readonly class GetGradeBookInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
        public ?SchoolYear $year = null,
    ) {
    }
}
