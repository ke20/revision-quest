<?php

declare(strict_types=1);

namespace App\Application\Command\Device\UnlockClassPupil;

use App\Application\Bus\Output;
use App\Domain\Device\DeviceId;

/**
 * Code juste : la partie est ouverte sur ce poste ($deviceId). Code faux : les essais qui restent (0 : élève bloqué).
 * Un code faux n'est pas une exception : l'essai compté doit être enregistré (une exception annulerait la transaction).
 */
final readonly class UnlockClassPupilOutput implements Output
{
    private function __construct(
        public ?DeviceId $deviceId,
        public bool $shared,
        public ?int $attemptsLeft,
    ) {
    }

    public static function unlocked(DeviceId $deviceId, bool $shared): self
    {
        return new self($deviceId, $shared, null);
    }

    public static function wrongPin(int $attemptsLeft): self
    {
        return new self(null, false, $attemptsLeft);
    }
}
