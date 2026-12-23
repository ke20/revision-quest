<?php

declare(strict_types=1);

namespace App\Application\Command\Course;

use App\Domain\Course\CourseId;

/**
 * La clé de verrou des commandes qui changent un chapitre : deux parents qui le modifient en même temps passent l'un
 * après l'autre, et le second voit que la version a changé.
 */
final class CourseLock
{
    public static function key(CourseId $courseId): string
    {
        return 'course:'.$courseId->value;
    }
}
