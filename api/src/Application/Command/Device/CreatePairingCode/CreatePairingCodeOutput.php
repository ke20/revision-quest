<?php

declare(strict_types=1);

namespace App\Application\Command\Device\CreatePairingCode;

use App\Application\Bus\Output;

/**
 * Le code en clair : il n'est montré qu'ici.
 */
final readonly class CreatePairingCodeOutput implements Output
{
    public function __construct(
        public string $code,
        public \DateTimeImmutable $expiresAt,
    ) {
    }
}
