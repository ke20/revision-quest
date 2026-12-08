<?php

declare(strict_types=1);

namespace App\Domain\Progress;

enum EventType: string
{
    /** Une mauvaise réponse. */
    case Mistake = 'mistake';

    /** Une session de jeu sur un monde. */
    case Session = 'session';

    public const int MAX_LENGTH = 10;
}
