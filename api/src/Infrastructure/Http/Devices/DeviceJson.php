<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Devices;

use App\Application\Query\Device\DeviceChildOutput;
use App\Application\Query\Device\DeviceOutput;
use App\Infrastructure\Http\JsonDate;

/**
 * Les schémas Device et DeviceChild du contrat (oas/schemas/device.yaml).
 */
final class DeviceJson
{
    /**
     * @return array{id: string, label: string, shared: bool, createdAt: string, lastSyncAt: ?string}
     */
    public static function device(DeviceOutput $device): array
    {
        return [
            'id' => $device->id,
            'label' => $device->label,
            'shared' => $device->shared,
            'createdAt' => JsonDate::format($device->createdAt),
            'lastSyncAt' => JsonDate::formatOrNull($device->lastSyncAt),
        ];
    }

    /**
     * @return array{id: string, pseudo: string, level: string, avatar: string, unlocked: bool, hasPin: bool, pinKind: string}
     */
    public static function child(DeviceChildOutput $child): array
    {
        return [
            'id' => $child->id,
            'pseudo' => $child->pseudo,
            'level' => $child->level,
            'avatar' => $child->avatar,
            'unlocked' => $child->unlocked,
            'hasPin' => $child->hasPin,
            'pinKind' => $child->pinKind,
        ];
    }
}
