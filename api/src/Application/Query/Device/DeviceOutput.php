<?php

declare(strict_types=1);

namespace App\Application\Query\Device;

use App\Application\Bus\Output;
use App\Domain\Device\Device;

final readonly class DeviceOutput implements Output
{
    public function __construct(
        public string $id,
        public string $label,
        public bool $shared,
        public \DateTimeImmutable $createdAt,
        public ?\DateTimeImmutable $lastSyncAt,
    ) {
    }

    public static function of(Device $device): self
    {
        return new self($device->id()->value, $device->label()->value, $device->isShared(), $device->createdAt(), $device->lastSyncAt());
    }
}
