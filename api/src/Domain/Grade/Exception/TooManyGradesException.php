<?php

declare(strict_types=1);

namespace App\Domain\Grade\Exception;

use App\Domain\Family\ChildId;
use App\Domain\Grade\Grade;
use App\Domain\Grade\SchoolYear;

/**
 * L'enfant a déjà Grade::MAX_PER_YEAR notes dans cette année scolaire.
 */
final class TooManyGradesException extends \DomainException
{
    public static function in(ChildId $childId, SchoolYear $year): self
    {
        return new self(\sprintf('Child "%s" already has %d grades in school year %d.', $childId, Grade::MAX_PER_YEAR, $year->value));
    }
}
