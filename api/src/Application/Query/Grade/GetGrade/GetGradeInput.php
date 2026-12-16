<?php

declare(strict_types=1);

namespace App\Application\Query\Grade\GetGrade;

use App\Application\Bus\QueryInput;
use App\Application\Query\Grade\GradeOutput;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;
use App\Domain\Grade\GradeId;

/**
 * Une note d'un enfant, pour l'un de ses parents.
 *
 * @implements QueryInput<GradeOutput>
 */
final readonly class GetGradeInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
        public GradeId $gradeId,
    ) {
    }
}
