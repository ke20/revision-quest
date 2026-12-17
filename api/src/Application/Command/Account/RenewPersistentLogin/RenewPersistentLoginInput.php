<?php

declare(strict_types=1);

namespace App\Application\Command\Account\RenewPersistentLogin;

use App\Application\Bus\CommandInput;
use App\Application\Bus\ExclusiveInput;

/**
 * @implements CommandInput<RenewPersistentLoginOutput>
 */
final readonly class RenewPersistentLoginInput implements CommandInput, ExclusiveInput
{
    public function __construct(
        #[\SensitiveParameter]
        public string $series,
        #[\SensitiveParameter]
        public string $token,
    ) {
    }

    public function lockKey(): string
    {
        return 'persistent-login:'.hash('sha256', $this->series);
    }
}
