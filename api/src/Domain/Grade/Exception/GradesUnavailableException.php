<?php

declare(strict_types=1);

namespace App\Domain\Grade\Exception;

use App\Domain\Family\ChildId;

/**
 * Les notes commencent en 6e : le niveau de cet enfant est avant.
 */
final class GradesUnavailableException extends \DomainException
{
    public static function for(ChildId $childId): self
    {
        return new self(\sprintf('Child "%s" is below 6e: no grades.', $childId));
    }
}
