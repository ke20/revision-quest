<?php

declare(strict_types=1);

namespace App\Application\Command\Account\EndPersistentLogin;

use App\Application\Bus\CommandInput;

/**
 * @implements CommandInput<EndPersistentLoginOutput>
 */
final readonly class EndPersistentLoginInput implements CommandInput
{
    public function __construct(
        #[\SensitiveParameter]
        public string $series,
    ) {
    }
}
