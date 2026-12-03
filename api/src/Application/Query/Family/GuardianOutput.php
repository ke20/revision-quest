<?php

declare(strict_types=1);

namespace App\Application\Query\Family;

use App\Domain\Family\Guardian;

final readonly class GuardianOutput
{
    public function __construct(
        public string $adultId,
        public string $email,
        public \DateTimeImmutable $since,
    ) {
    }

    public static function of(Guardian $guardian): self
    {
        return new self($guardian->adult()->id()->value, $guardian->adult()->email()->value, $guardian->since());
    }
}
