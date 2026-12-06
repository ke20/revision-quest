<?php

declare(strict_types=1);

namespace App\Application\Command\Device\PairDevice;

use App\Application\Bus\Output;
use App\Domain\Device\DeviceId;
use App\Domain\Device\DeviceKey;
use App\Domain\Family\ChildId;

/**
 * L'appareil (nouveau ou déjà connu), sa clé à reposer dans le cookie, son mode et l'enfant relié.
 */
final readonly class PairedDeviceOutput implements Output
{
    public function __construct(
        public DeviceId $deviceId,
        public DeviceKey $deviceKey,
        public bool $shared,
        public ChildId $childId,
    ) {
    }
}
