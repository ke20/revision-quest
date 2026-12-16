<?php

declare(strict_types=1);

namespace App\Domain\Grade\Exception;

use App\Domain\Grade\GradeId;

/**
 * La note n'existe pas, ou n'est pas celle de cet enfant.
 */
final class GradeNotFoundException extends \DomainException
{
    public static function withId(GradeId $id): self
    {
        return new self(\sprintf('Grade "%s" not found.', $id));
    }
}
