<?php

declare(strict_types=1);

namespace App\Application\Query\Account\FindPersistentLogin;

use App\Application\Bus\Output;

final readonly class PersistentLoginOutput implements Output
{
    public function __construct(
        public string $email,
        /** Empreinte du jeton en cours. */
        public string $tokenHash,
        public \DateTimeImmutable $lastUsedAt,
        /** Le jeton demandé est accepté (en cours, ou précédent depuis peu) ; false sans jeton demandé. */
        public bool $tokenAccepted,
    ) {
    }
}
