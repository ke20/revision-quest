<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Device\DeviceLabel;

/**
 * DeviceLabel en colonne texte. Nom à utiliser dans les attributs du domaine : 'device_label'.
 *
 * @extends StringValueType<DeviceLabel>
 */
final class DeviceLabelType extends StringValueType
{
    protected function fromDatabase(string $value): DeviceLabel
    {
        return DeviceLabel::fromDatabase($value);
    }
}
