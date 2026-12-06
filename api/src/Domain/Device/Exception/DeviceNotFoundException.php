<?php

declare(strict_types=1);

namespace App\Domain\Device\Exception;

use App\Domain\Device\DeviceId;

/**
 * L'appareil n'existe pas, ou n'est relié à aucun enfant de cet adulte (on ne révèle pas qu'il existe).
 */
final class DeviceNotFoundException extends \DomainException
{
    public static function withId(DeviceId $id): self
    {
        return new self(\sprintf('Device "%s" not found.', $id));
    }
}
