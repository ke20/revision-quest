<?php

declare(strict_types=1);

namespace App\Domain\Account;

/**
 * Ce qu'il faut faire d'un compte sans connexion depuis longtemps (Adult::inactivityStep()).
 */
enum InactivityStep
{
    case Nothing;
    case Warn;
    case Delete;
}
