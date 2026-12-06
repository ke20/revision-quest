<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Devices\RenameDevice;

use App\Domain\Device\DeviceLabel;
use App\Infrastructure\Http\ValueObject;

final readonly class RenameDevicePayload
{
    public function __construct(
        #[ValueObject(DeviceLabel::class)]
        public string $label,
    ) {
    }
}
