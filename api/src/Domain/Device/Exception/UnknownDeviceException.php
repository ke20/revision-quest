<?php

declare(strict_types=1);

namespace App\Domain\Device\Exception;

/**
 * La clé d'appareil manque, est mal formée ou ne correspond à aucun appareil.
 */
final class UnknownDeviceException extends \DomainException
{
    public static function create(): self
    {
        return new self('Missing or unknown device key.');
    }
}
