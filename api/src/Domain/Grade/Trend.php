<?php

declare(strict_types=1);

namespace App\Domain\Grade;

/**
 * Le sens des dernières notes d'une matière : en hausse, en baisse ou stable.
 */
enum Trend: string
{
    case Up = 'up';
    case Down = 'down';
    case Stable = 'stable';
}
