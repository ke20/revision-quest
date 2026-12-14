<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Me\ChooseRole;

use App\Domain\Account\Role;
use App\Infrastructure\Http\ValueObject;

final readonly class ChooseRolePayload
{
    public function __construct(
        #[ValueObject(Role::class)]
        public string $role,
    ) {
    }
}
