<?php

declare(strict_types=1);

namespace App\Application\Command\Account\StartPersistentLogin;

use App\Application\Bus\CommandInput;
use App\Domain\Shared\Email;

/**
 * @implements CommandInput<StartPersistentLoginOutput>
 */
final readonly class StartPersistentLoginInput implements CommandInput
{
    public function __construct(
        public Email $email,
        #[\SensitiveParameter]
        public string $series,
        #[\SensitiveParameter]
        public string $token,
    ) {
    }
}
