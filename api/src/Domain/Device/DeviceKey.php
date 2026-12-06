<?php

declare(strict_types=1);

namespace App\Domain\Device;

/**
 * La clé d'un appareil, gardée par le navigateur dans le cookie rq_device. Le serveur n'en garde que l'empreinte.
 */
final readonly class DeviceKey
{
    private const string FORMAT = '/^[A-Za-z0-9_-]{43}\z/';

    private function __construct(
        public string $value,
    ) {
    }

    public static function generate(): self
    {
        return new self(Secret::token());
    }

    /**
     * @throws \InvalidArgumentException si ce n'est pas une clé d'appareil
     */
    public static function fromString(string $value): self
    {
        if (1 !== preg_match(self::FORMAT, $value)) {
            throw new \InvalidArgumentException('Not a device key.');
        }

        return new self($value);
    }
}
