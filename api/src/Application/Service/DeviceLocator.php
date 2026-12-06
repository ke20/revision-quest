<?php

declare(strict_types=1);

namespace App\Application\Service;

use App\Application\Port\SecretHasher;
use App\Domain\Device\Device;
use App\Domain\Device\DeviceKey;
use App\Domain\Device\DeviceRepository;
use App\Domain\Device\Exception\UnknownDeviceException;

/**
 * L'appareil d'une clé (cookie rq_device), retrouvé par son empreinte.
 */
final readonly class DeviceLocator
{
    public function __construct(
        private DeviceRepository $devices,
        private SecretHasher $hasher,
    ) {
    }

    /**
     * @throws UnknownDeviceException
     */
    public function get(DeviceKey $key): Device
    {
        return $this->devices->getByKeyHash($this->hasher->hash($key->value));
    }

    public function find(?DeviceKey $key): ?Device
    {
        return $key instanceof DeviceKey ? $this->devices->findByKeyHash($this->hasher->hash($key->value)) : null;
    }
}
