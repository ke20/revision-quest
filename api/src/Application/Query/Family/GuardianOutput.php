<?php

declare(strict_types=1);

namespace App\Application\Query\Family;

use App\Domain\Family\Guardian;

final readonly class GuardianOutput
{
    public function __construct(
        public string $adultId,
        /** L'adresse masquée (Email::hint()) : un parent ne voit pas l'adresse des autres. */
        public string $emailHint,
        public \DateTimeImmutable $since,
    ) {
    }

    public static function of(Guardian $guardian): self
    {
        return new self($guardian->adult()->id()->value, $guardian->adult()->email()->hint(), $guardian->since());
    }
}
