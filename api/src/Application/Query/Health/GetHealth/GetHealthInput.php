<?php

declare(strict_types=1);

namespace App\Application\Query\Health\GetHealth;

use App\Application\Bus\QueryInput;

/**
 * @implements QueryInput<GetHealthOutput>
 */
final readonly class GetHealthInput implements QueryInput
{
}
