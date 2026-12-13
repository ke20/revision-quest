<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Invitations;

use App\Application\Query\Family\ListChildInvitations\InvitationOutput;
use App\Application\Query\Family\ListReceivedInvitations\ReceivedInvitationOutput;
use App\Infrastructure\Http\JsonDate;

/**
 * Les invitations en JSON (Invitation et ReceivedInvitation du contrat).
 */
final class InvitationJson
{
    /**
     * @return array{id: string, emailHint: string, invitedBy: string, createdAt: string, expiresAt: string}
     */
    public static function of(InvitationOutput $invitation): array
    {
        return [
            'id' => $invitation->id,
            'emailHint' => $invitation->emailHint,
            'invitedBy' => $invitation->invitedBy,
            'createdAt' => JsonDate::format($invitation->createdAt),
            'expiresAt' => JsonDate::format($invitation->expiresAt),
        ];
    }

    /**
     * @return array{id: string, child: array{id: string, pseudo: string, avatar: string}, invitedByHint: string, expiresAt: string}
     */
    public static function received(ReceivedInvitationOutput $invitation): array
    {
        return [
            'id' => $invitation->id,
            'child' => ['id' => $invitation->childId, 'pseudo' => $invitation->pseudo, 'avatar' => $invitation->avatar],
            'invitedByHint' => $invitation->invitedByHint,
            'expiresAt' => JsonDate::format($invitation->expiresAt),
        ];
    }
}
