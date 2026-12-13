<?php

declare(strict_types=1);

namespace App\Application\Command\Family\DeleteInvitation;

use App\Application\Bus\CommandInput;
use App\Domain\Account\AdultId;
use App\Domain\Family\InvitationId;

/**
 * @implements CommandInput<DeleteInvitationOutput>
 */
final readonly class DeleteInvitationInput implements CommandInput
{
    public function __construct(
        public AdultId $adultId,
        public InvitationId $invitationId,
    ) {
    }
}
