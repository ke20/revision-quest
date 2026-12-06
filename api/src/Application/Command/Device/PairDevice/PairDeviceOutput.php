<?php

declare(strict_types=1);

namespace App\Application\Command\Device\PairDevice;

use App\Application\Bus\Output;

/**
 * Relié ($paired, $attemptsLeft null), ou carte juste et code de l'enfant faux : les essais qui restent avec cette
 * carte (0 : carte désactivée). Un code faux n'est pas une exception : l'essai compté doit être enregistré (une
 * exception annulerait la transaction).
 */
final readonly class PairDeviceOutput implements Output
{
    private function __construct(
        public ?PairedDeviceOutput $paired,
        public ?int $attemptsLeft,
    ) {
    }

    public static function paired(PairedDeviceOutput $paired): self
    {
        return new self($paired, null);
    }

    public static function wrongPin(int $attemptsLeft): self
    {
        return new self(null, $attemptsLeft);
    }
}
