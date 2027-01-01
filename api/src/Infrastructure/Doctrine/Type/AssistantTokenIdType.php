<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Account\AssistantTokenId;

/**
 * AssistantTokenId en colonne UUID. Nom à utiliser dans les attributs du domaine : 'assistant_token_id'.
 */
final class AssistantTokenIdType extends EntityIdType
{
    protected function fromString(string $value): AssistantTokenId
    {
        return AssistantTokenId::fromString($value);
    }
}
