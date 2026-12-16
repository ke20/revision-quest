<?php

declare(strict_types=1);

namespace App\Application\Command\Grade\AddGrade;

use App\Application\Bus\CommandInput;
use App\Application\Bus\ExclusiveInput;
use App\Application\Command\Grade\GradesLock;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;
use App\Domain\Grade\Day;
use App\Domain\Grade\GradeLabel;
use App\Domain\Grade\GradeSubject;
use App\Domain\Grade\Mark;

/**
 * @implements CommandInput<AddGradeOutput>
 */
final readonly class AddGradeInput implements CommandInput, ExclusiveInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
        public GradeSubject $subject,
        public Day $day,
        public Mark $mark,
        public ?GradeLabel $label = null,
    ) {
    }

    public function lockKey(): string
    {
        return GradesLock::key($this->childId);
    }
}
