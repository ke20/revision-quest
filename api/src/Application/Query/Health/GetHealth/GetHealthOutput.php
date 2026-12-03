<?php

declare(strict_types=1);

namespace App\Application\Query\Health\GetHealth;

use App\Application\Bus\Output;

final readonly class GetHealthOutput implements Output
{
    public function __construct(
        public bool $database,
    ) {
    }

    public function isHealthy(): bool
    {
        return $this->database;
    }
}
