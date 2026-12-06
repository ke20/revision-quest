<?php

declare(strict_types=1);

namespace App\Application\Command\Device\UnlockDeviceChild;

use App\Application\Bus\Output;

/**
 * Code juste : déverrouillé. Code faux : les essais qui restent (0 : profil retiré du poste). Un code faux n'est pas
 * une exception : l'essai compté doit être enregistré (une exception annulerait la transaction).
 */
final readonly class UnlockDeviceChildOutput implements Output
{
    public function __construct(
        public bool $unlocked,
        public int $attemptsLeft,
    ) {
    }
}
