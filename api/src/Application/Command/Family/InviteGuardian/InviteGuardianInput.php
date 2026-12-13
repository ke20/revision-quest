<?php

declare(strict_types=1);

namespace App\Application\Command\Family\InviteGuardian;

use App\Application\Bus\CommandInput;
use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;
use App\Domain\Shared\Email;

/**
 * @implements CommandInput<InviteGuardianOutput>
 */
final readonly class InviteGuardianInput implements CommandInput
{
    public function __construct(
        public AdultId $adultId,
        public ChildId $childId,
        public Email $email,
    ) {
    }
}
