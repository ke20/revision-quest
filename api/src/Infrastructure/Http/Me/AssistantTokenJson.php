<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Me;

use App\Application\Command\Account\CreateAssistantToken\CreateAssistantTokenOutput;
use App\Application\Query\Account\AssistantTokenOutput;
use App\Infrastructure\Http\JsonDate;

/**
 * Les schémas AssistantToken et AssistantTokenCreated du contrat (oas/schemas/account.yaml).
 */
final class AssistantTokenJson
{
    /**
     * @return array{id: string, label: string, createdAt: string, expiresAt: string, lastUsedAt: ?string}
     */
    public static function of(AssistantTokenOutput $token): array
    {
        return [
            'id' => $token->id,
            'label' => $token->label,
            'createdAt' => JsonDate::format($token->createdAt),
            'expiresAt' => JsonDate::format($token->expiresAt),
            'lastUsedAt' => JsonDate::formatOrNull($token->lastUsedAt),
        ];
    }

    /**
     * @return array{id: string, label: string, token: string, createdAt: string, expiresAt: string}
     */
    public static function created(CreateAssistantTokenOutput $token): array
    {
        return [
            'id' => $token->id,
            'label' => $token->label,
            'token' => $token->token,
            'createdAt' => JsonDate::format($token->createdAt),
            'expiresAt' => JsonDate::format($token->expiresAt),
        ];
    }
}
