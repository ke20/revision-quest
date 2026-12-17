<?php

declare(strict_types=1);

namespace App\Application\Query\Account\FindPersistentLogin;

use App\Application\Bus\QueryInput;

/**
 * La connexion gardée de cette série ; avec un jeton, dit aussi s'il est accepté.
 *
 * @implements QueryInput<PersistentLoginOutput>
 */
final readonly class FindPersistentLoginInput implements QueryInput
{
    public function __construct(
        #[\SensitiveParameter]
        public string $series,
        #[\SensitiveParameter]
        public ?string $token = null,
    ) {
    }
}
