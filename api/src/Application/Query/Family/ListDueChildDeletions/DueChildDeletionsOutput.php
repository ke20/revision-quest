<?php

declare(strict_types=1);

namespace App\Application\Query\Family\ListDueChildDeletions;

use App\Application\Bus\Output;

final readonly class DueChildDeletionsOutput implements Output
{
    /**
     * @param list<string> $childIds
     */
    public function __construct(
        public array $childIds,
    ) {
    }
}
