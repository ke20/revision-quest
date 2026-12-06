<?php

declare(strict_types=1);

namespace App\Application\Port;

use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email;

/**
 * Prévient un parent que la carte de connexion de son enfant a été désactivée après des codes faux (sans doute volée).
 */
interface LoginCardNotifier
{
    public function cardDisabled(Email $to, Pseudo $pseudo): void;
}
