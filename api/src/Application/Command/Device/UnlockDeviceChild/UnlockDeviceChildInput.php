<?php

declare(strict_types=1);

namespace App\Application\Command\Device\UnlockDeviceChild;

use App\Application\Bus\CommandInput;
use App\Application\Bus\ExclusiveInput;
use App\Domain\Device\DeviceKey;
use App\Domain\Family\ChildId;

/**
 * @implements CommandInput<UnlockDeviceChildOutput>
 */
final readonly class UnlockDeviceChildInput implements CommandInput, ExclusiveInput
{
    public function __construct(
        public DeviceKey $deviceKey,
        public ChildId $childId,
        public string $pin,
    ) {
    }

    /**
     * Les essais sur un même appareil passent l'un après l'autre : chaque code faux est compté.
     */
    public function lockKey(): string
    {
        return 'unlock:'.hash('sha256', $this->deviceKey->value);
    }
}
