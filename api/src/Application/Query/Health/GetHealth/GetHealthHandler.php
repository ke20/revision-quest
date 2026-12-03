<?php

declare(strict_types=1);

namespace App\Application\Query\Health\GetHealth;

use App\Application\Bus\QueryHandler;
use App\Application\Port\DatabaseProbe;

final readonly class GetHealthHandler implements QueryHandler
{
    public function __construct(
        private DatabaseProbe $database,
    ) {
    }

    public function __invoke(GetHealthInput $input): GetHealthOutput
    {
        return new GetHealthOutput(database: $this->database->isReachable());
    }
}
