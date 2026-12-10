<?php

declare(strict_types=1);

namespace App\Application\Query\Progress\GetChildActivity;

use App\Application\Bus\Output;

final readonly class GetChildActivityOutput implements Output
{
    /**
     * @param array<string, int> $days secondes par jour joué, du plus ancien au plus récent
     */
    public function __construct(
        public array $days,
    ) {
    }
}
