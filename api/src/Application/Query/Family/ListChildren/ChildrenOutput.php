<?php

declare(strict_types=1);

namespace App\Application\Query\Family\ListChildren;

use App\Application\Bus\Output;
use App\Application\Query\Family\ChildOutput;

final readonly class ChildrenOutput implements Output
{
    /**
     * @param list<ChildOutput> $children du plus ancien au plus récent
     */
    public function __construct(
        public array $children,
    ) {
    }
}
