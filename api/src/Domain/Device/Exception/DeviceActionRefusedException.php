<?php

declare(strict_types=1);

namespace App\Domain\Device\Exception;

/**
 * Une action d'appareil refusée : oublier un poste partagé, ou agir pour un enfant verrouillé.
 */
final class DeviceActionRefusedException extends \DomainException
{
    public static function shared(): self
    {
        return new self('A shared device cannot be forgotten at once: each child removes their profile.');
    }

    public static function childLocked(): self
    {
        return new self('The child is locked on this device.');
    }
}
