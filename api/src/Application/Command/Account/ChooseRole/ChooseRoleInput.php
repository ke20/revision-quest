<?php

declare(strict_types=1);

namespace App\Application\Command\Account\ChooseRole;

use App\Application\Bus\AdultLock;
use App\Application\Bus\CommandInput;
use App\Application\Bus\ExclusiveInput;
use App\Domain\Account\AdultId;
use App\Domain\Account\Role;

/**
 * @implements CommandInput<ChooseRoleOutput>
 */
final readonly class ChooseRoleInput implements CommandInput, ExclusiveInput
{
    public function __construct(
        public AdultId $adultId,
        public Role $role,
    ) {
    }

    /**
     * Le verrou de l'adulte (AdultLock) : pas d'enfant ni de classe créés pendant que le rôle change.
     */
    public function lockKey(): string
    {
        return AdultLock::key($this->adultId);
    }
}
