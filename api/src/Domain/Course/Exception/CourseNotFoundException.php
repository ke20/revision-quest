<?php

declare(strict_types=1);

namespace App\Domain\Course\Exception;

use App\Domain\Course\CourseId;

/**
 * Le chapitre n'existe pas, ou n'est pas visible pour cet adulte ou cet enfant.
 */
final class CourseNotFoundException extends \DomainException
{
    public static function withId(CourseId $id): self
    {
        return new self(\sprintf('Course "%s" not found.', $id));
    }
}
