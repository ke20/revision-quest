<?php

declare(strict_types=1);

namespace App\Application\Command\Device\PairDevice;

use App\Application\Bus\CommandInput;
use App\Application\Bus\ExclusiveInput;
use App\Domain\Device\DeviceKey;
use App\Domain\Device\DeviceLabel;
use App\Domain\Device\Secret;

/**
 * Relier l'appareil avec le code d'un parent, ou la carte de l'enfant et son code. $deviceKey : la clé que l'appareil
 * a déjà (cookie), pour lui ajouter un enfant. $label et $shared : pour un nouvel appareil seulement.
 *
 * @implements CommandInput<PairDeviceOutput>
 */
final readonly class PairDeviceInput implements CommandInput, ExclusiveInput
{
    private function __construct(
        public ?string $pairingCode,
        public ?string $card,
        public ?string $pin,
        public ?DeviceKey $deviceKey,
        public ?DeviceLabel $label,
        public bool $shared,
    ) {
    }

    /**
     * Les essais avec une même carte, ou un même code de liaison, passent l'un après l'autre.
     */
    public function lockKey(): string
    {
        return null !== $this->card
            ? 'pair-card:'.hash('sha256', Secret::normalizeCard($this->card))
            : 'pair-code:'.hash('sha256', Secret::normalizeCode((string) $this->pairingCode));
    }

    public static function withPairingCode(string $code, ?DeviceKey $deviceKey = null, ?DeviceLabel $label = null, bool $shared = false): self
    {
        return new self($code, null, null, $deviceKey, $label, $shared);
    }

    /**
     * @param string $card secret du QR code ou code court de la carte
     * @param string $pin le code de l'enfant, tel que tapé
     */
    public static function withCard(string $card, string $pin, ?DeviceKey $deviceKey = null, ?DeviceLabel $label = null, bool $shared = false): self
    {
        return new self(null, $card, $pin, $deviceKey, $label, $shared);
    }
}
