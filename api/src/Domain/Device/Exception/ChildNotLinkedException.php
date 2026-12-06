<?php

declare(strict_types=1);

namespace App\Domain\Device\Exception;

use App\Domain\Device\DeviceId;
use App\Domain\Family\ChildId;

/**
 * L'appareil est reconnu, mais cet enfant ne lui est pas relié (ou plus).
 */
final class ChildNotLinkedException extends \DomainException
{
    public static function to(DeviceId $deviceId, ChildId $childId): self
    {
        return new self(\sprintf('Child "%s" is not linked to device "%s".', $childId, $deviceId));
    }
}
