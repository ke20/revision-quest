<?php

declare(strict_types=1);

namespace App\Application\Command\Grade\UpdateGrade;

use App\Application\Bus\CommandInput;
use App\Application\Bus\ExclusiveInput;
use App\Application\Command\Grade\GradesLock;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;
use App\Domain\Grade\Day;
use App\Domain\Grade\GradeId;
use App\Domain\Grade\GradeLabel;
use App\Domain\Grade\GradeSubject;

/**
 * Les champs à changer : null, inchangé. La moyenne de la classe et l'intitulé changent seulement si
 * $changeClassAverage ou $changeLabel (null les efface alors).
 *
 * @implements CommandInput<UpdateGradeOutput>
 */
final readonly class UpdateGradeInput implements CommandInput, ExclusiveInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
        public GradeId $gradeId,
        public ?GradeSubject $subject = null,
        public ?Day $day = null,
        public ?float $value = null,
        public ?float $outOf = null,
        public ?float $coefficient = null,
        public bool $changeClassAverage = false,
        public ?float $classAverage = null,
        public bool $changeLabel = false,
        public ?GradeLabel $label = null,
    ) {
    }

    public function lockKey(): string
    {
        return GradesLock::key($this->childId);
    }
}
