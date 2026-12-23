<?php

declare(strict_types=1);

namespace App\Domain\Course\Exception;

use App\Domain\Account\AdultId;
use App\Domain\Course\CourseId;

/**
 * L'adulte voit le chapitre sans pouvoir le modifier (un parent et le chapitre de l'enseignant de son enfant).
 */
final class CourseReadOnlyException extends \DomainException
{
    public static function for(CourseId $id, AdultId $adultId): self
    {
        return new self(\sprintf('Adult "%s" cannot change course "%s".', $adultId, $id));
    }
}
