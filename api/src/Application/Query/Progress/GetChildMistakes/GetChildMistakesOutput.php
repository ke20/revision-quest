<?php

declare(strict_types=1);

namespace App\Application\Query\Progress\GetChildMistakes;

use App\Application\Bus\Output;
use App\Application\Query\Progress\EventOutput;

final readonly class GetChildMistakesOutput implements Output
{
    /**
     * @param list<EventOutput> $mistakes de la plus récente à la plus ancienne
     */
    public function __construct(
        public array $mistakes,
    ) {
    }
}
