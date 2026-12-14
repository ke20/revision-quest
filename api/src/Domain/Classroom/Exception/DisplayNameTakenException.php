<?php

declare(strict_types=1);

namespace App\Domain\Classroom\Exception;

use App\Domain\Classroom\ClassroomId;

/**
 * Un autre enfant de la classe porte déjà ce nom (sans tenir compte de la casse ni des espaces).
 */
final class DisplayNameTakenException extends \DomainException
{
    public static function in(ClassroomId $id): self
    {
        return new self(\sprintf('This display name is already taken in classroom "%s".', $id));
    }
}
