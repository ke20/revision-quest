<?php

declare(strict_types=1);

namespace App\Domain\Course\Exception;

use App\Domain\Account\AdultId;
use App\Domain\Course\Course;

/**
 * L'adulte a déjà écrit Course::MAX_PER_AUTHOR chapitres.
 */
final class TooManyCoursesException extends \DomainException
{
    public static function for(AdultId $adultId): self
    {
        return new self(\sprintf('Adult "%s" already wrote %d courses.', $adultId, Course::MAX_PER_AUTHOR));
    }
}
