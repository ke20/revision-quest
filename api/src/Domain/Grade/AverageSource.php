<?php

declare(strict_types=1);

namespace App\Domain\Grade;

/**
 * D'où vient la moyenne d'une période : calculée à partir des notes, ou recopiée du bulletin.
 */
enum AverageSource: string
{
    case Grades = 'grades';
    case Report = 'report';
}
