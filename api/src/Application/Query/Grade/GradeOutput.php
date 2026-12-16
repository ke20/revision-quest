<?php

declare(strict_types=1);

namespace App\Application\Query\Grade;

use App\Application\Bus\Output;
use App\Domain\Grade\Grade;
use App\Domain\Grade\Periods;

final readonly class GradeOutput implements Output
{
    public function __construct(
        public string $id,
        public string $subject,
        public string $date,
        public float $value,
        public float $outOf,
        public float $coefficient,
        public ?float $classAverage,
        public ?string $label,
        public int $period,
    ) {
    }

    public static function of(Grade $grade, Periods $periods): self
    {
        $mark = $grade->mark();

        return new self(
            $grade->id()->value,
            $grade->subject()->value,
            $grade->day()->value,
            $mark->value,
            $mark->outOf,
            $mark->coefficient,
            $mark->classAverage,
            $grade->label()?->value,
            $periods->periodOf($grade->day()),
        );
    }
}
