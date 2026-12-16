<?php

declare(strict_types=1);

namespace App\Application\Command\Grade\DeleteGrade;

use App\Application\Bus\CommandInput;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;
use App\Domain\Grade\GradeId;

/**
 * @implements CommandInput<DeleteGradeOutput>
 */
final readonly class DeleteGradeInput implements CommandInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
        public GradeId $gradeId,
    ) {
    }
}
