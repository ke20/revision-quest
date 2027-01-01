<?php

declare(strict_types=1);

namespace App\Application\Command\Account\CreateAssistantToken;

use App\Application\Bus\AdultLock;
use App\Application\Bus\CommandInput;
use App\Application\Bus\ExclusiveInput;
use App\Domain\Account\AdultId;
use App\Domain\Account\AssistantTokenLabel;

/**
 * @implements CommandInput<CreateAssistantTokenOutput>
 */
final readonly class CreateAssistantTokenInput implements CommandInput, ExclusiveInput
{
    public function __construct(
        public AdultId $adultId,
        public AssistantTokenLabel $label,
    ) {
    }

    /**
     * Le plafond de jetons et le rôle ne changent pas pendant la création.
     */
    public function lockKey(): string
    {
        return AdultLock::key($this->adultId);
    }
}
