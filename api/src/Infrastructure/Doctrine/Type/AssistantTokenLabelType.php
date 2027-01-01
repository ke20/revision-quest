<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Type;

use App\Domain\Account\AssistantTokenLabel;

/**
 * AssistantTokenLabel en colonne texte. Nom à utiliser dans les attributs du domaine : 'assistant_token_label'.
 *
 * @extends StringValueType<AssistantTokenLabel>
 */
final class AssistantTokenLabelType extends StringValueType
{
    protected function fromDatabase(string $value): AssistantTokenLabel
    {
        return AssistantTokenLabel::fromDatabase($value);
    }
}
