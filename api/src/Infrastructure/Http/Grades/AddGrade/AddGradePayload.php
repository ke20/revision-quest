<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Grades\AddGrade;

use App\Domain\Grade\Day;
use App\Domain\Grade\GradeLabel;
use App\Domain\Grade\GradeSubject;
use App\Domain\Grade\Mark;
use App\Infrastructure\Http\ValueObject;

/**
 * Une note : matière, jour et note obligatoires ; barème (20), coefficient (1), moyenne de la classe et intitulé
 * facultatifs.
 */
final class AddGradePayload
{
    public float $outOf = Mark::TWENTY;

    public float $coefficient = 1.0;

    public ?float $classAverage = null;

    #[ValueObject(GradeLabel::class)]
    public ?string $label = null;

    public function __construct(
        #[ValueObject(GradeSubject::class)]
        public string $subject,
        #[ValueObject(Day::class)]
        public string $date,
        public float $value,
    ) {
    }
}
