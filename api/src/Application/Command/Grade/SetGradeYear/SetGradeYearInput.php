<?php

declare(strict_types=1);

namespace App\Application\Command\Grade\SetGradeYear;

use App\Application\Bus\CommandInput;
use App\Application\Bus\ExclusiveInput;
use App\Application\Command\Grade\GradesLock;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;
use App\Domain\Grade\Day;
use App\Domain\Grade\PeriodKind;
use App\Domain\Grade\SchoolYear;

/**
 * Les périodes d'une année scolaire. $ends null : les dates par défaut du découpage.
 *
 * @implements CommandInput<SetGradeYearOutput>
 */
final readonly class SetGradeYearInput implements CommandInput, ExclusiveInput
{
    /**
     * @param list<Day>|null $ends
     */
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
        public SchoolYear $year,
        public PeriodKind $kind,
        public ?array $ends = null,
    ) {
    }

    public function lockKey(): string
    {
        return GradesLock::key($this->childId);
    }
}
