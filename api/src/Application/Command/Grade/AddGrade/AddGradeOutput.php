<?php

declare(strict_types=1);

namespace App\Application\Command\Grade\AddGrade;

use App\Application\Bus\Output;
use App\Domain\Grade\GradeId;

final readonly class AddGradeOutput implements Output
{
    public function __construct(
        public GradeId $gradeId,
    ) {
    }
}
