<?php

declare(strict_types=1);

namespace App\Application\Command\Grade\SetReportAverage;

use App\Application\Bus\CommandInput;
use App\Application\Bus\ExclusiveInput;
use App\Application\Command\Grade\GradesLock;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;
use App\Domain\Grade\GradeSubject;
use App\Domain\Grade\Mark;
use App\Domain\Grade\SchoolYear;

/**
 * La moyenne du bulletin d'une matière sur une période ; $mark est sur 20.
 *
 * @implements CommandInput<SetReportAverageOutput>
 */
final readonly class SetReportAverageInput implements CommandInput, ExclusiveInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
        public SchoolYear $year,
        public int $period,
        public GradeSubject $subject,
        public Mark $mark,
    ) {
    }

    public function lockKey(): string
    {
        return GradesLock::key($this->childId);
    }
}
