<?php

declare(strict_types=1);

namespace App\Domain\Classroom\Exception;

use App\Domain\Account\AdultId;
use App\Domain\Classroom\Classroom;

/**
 * L'adulte a déjà Classroom::MAX_PER_TEACHER classes.
 */
final class TooManyClassroomsException extends \DomainException
{
    public static function of(AdultId $adultId): self
    {
        return new self(\sprintf('Adult "%s" already has %d classrooms.', $adultId, Classroom::MAX_PER_TEACHER));
    }
}
