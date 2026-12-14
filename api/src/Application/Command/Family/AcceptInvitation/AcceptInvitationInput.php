<?php

declare(strict_types=1);

namespace App\Application\Command\Family\AcceptInvitation;

use App\Application\Bus\AdultLock;
use App\Application\Bus\CommandInput;
use App\Application\Bus\ExclusiveInput;
use App\Domain\Account\AdultId;
use App\Domain\Family\InvitationId;

/**
 * @implements CommandInput<AcceptInvitationOutput>
 */
final readonly class AcceptInvitationInput implements CommandInput, ExclusiveInput
{
    public function __construct(
        public AdultId $adultId,
        public InvitationId $invitationId,
    ) {
    }

    /**
     * Le verrou de l'adulte (AdultLock) : le plafond d'enfants par adulte tient même avec une création en même temps, et
     * le rôle ne change pas pendant l'acceptation.
     */
    public function lockKey(): string
    {
        return AdultLock::key($this->adultId);
    }
}
