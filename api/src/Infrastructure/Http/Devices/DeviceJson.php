<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Devices;

use App\Application\Query\Classroom\ClassroomMemberOutput;
use App\Application\Query\Device\DeviceChildOutput;
use App\Application\Query\Device\DeviceOutput;
use App\Application\Query\Device\ListDeviceClassrooms\DeviceClassroomOutput;
use App\Infrastructure\Http\JsonDate;

/**
 * Les schémas Device, DeviceChild et DeviceClassroom du contrat (oas/schemas/device.yaml).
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
     * @return array{id: string, pseudo: string, level: string, avatar: string, unlocked: bool, hasPin: bool, pinKind: string, classroomId: ?string}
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
            'classroomId' => $child->classroomId,
        ];
    }

    /**
     * Une classe d'un poste et la liste de ses élèves (nom choisi par leurs parents, jamais le pseudo).
     *
     * @return array{id: string, name: string, pupils: list<array{childId: string, displayName: string, hasPin: bool, pinKind: string, blocked: bool}>}
     */
    public static function classroom(DeviceClassroomOutput $classroom): array
    {
        return [
            'id' => $classroom->id,
            'name' => $classroom->name,
            'pupils' => array_map(static fn (ClassroomMemberOutput $pupil): array => [
                'childId' => $pupil->childId,
                'displayName' => $pupil->displayName,
                'hasPin' => $pupil->hasPin,
                'pinKind' => $pupil->pinKind,
                'blocked' => $pupil->blocked,
            ], $classroom->pupils),
        ];
    }
}
