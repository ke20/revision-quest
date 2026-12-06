<?php

declare(strict_types=1);

namespace App\Application\Command\Device\CreateLoginCard;

use App\Application\Bus\Output;

/**
 * Le secret du QR code et le code court en clair : ils ne sont montrés qu'ici.
 */
final readonly class CreateLoginCardOutput implements Output
{
    public function __construct(
        public string $secret,
        public string $code,
        public \DateTimeImmutable $issuedAt,
    ) {
    }
}
