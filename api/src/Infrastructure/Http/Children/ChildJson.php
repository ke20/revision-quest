<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Children;

use App\Application\Query\Family\ChildOutput;
use App\Application\Query\Family\GuardianOutput;
use App\Application\Query\Family\PendingDeletionOutput;
use App\Infrastructure\Http\JsonDate;

/**
 * Le schéma Child du contrat (oas/schemas/child.yaml).
 */
final class ChildJson
{
    /**
     * @return array{id: string, pseudo: string, level: string, avatar: string, hasPin: bool, pinKind: string, createdAt: string, guardians: list<array{adultId: string, emailHint: string, since: string}>, classrooms: list<never>, pendingDeletion: ?array{requestedBy: string, requestedAt: string, deleteAt: string}}
     */
    public static function of(ChildOutput $child): array
    {
        $pending = $child->pendingDeletion;

        return [
            'id' => $child->id,
            'pseudo' => $child->pseudo,
            'level' => $child->level,
            'avatar' => $child->avatar,
            'hasPin' => $child->hasPin,
            'pinKind' => $child->pinKind,
            'createdAt' => JsonDate::format($child->createdAt),
            'guardians' => array_map(static fn (GuardianOutput $guardian): array => [
                'adultId' => $guardian->adultId,
                'emailHint' => $guardian->emailHint,
                'since' => JsonDate::format($guardian->since),
            ], $child->guardians),
            // classes : étape 8
            'classrooms' => [],
            'pendingDeletion' => $pending instanceof PendingDeletionOutput ? self::pendingDeletion($pending) : null,
        ];
    }

    /**
     * Le schéma PendingDeletion du contrat.
     *
     * @return array{requestedBy: string, requestedAt: string, deleteAt: string}
     */
    public static function pendingDeletion(PendingDeletionOutput $pending): array
    {
        return [
            'requestedBy' => $pending->requestedBy,
            'requestedAt' => JsonDate::format($pending->requestedAt),
            'deleteAt' => JsonDate::format($pending->deleteAt),
        ];
    }
}
