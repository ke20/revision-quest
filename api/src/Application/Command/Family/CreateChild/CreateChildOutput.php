<?php

declare(strict_types=1);

namespace App\Application\Command\Family\CreateChild;

use App\Application\Bus\Output;
use App\Domain\Family\ChildId;

final readonly class CreateChildOutput implements Output
{
    public function __construct(
        public ChildId $childId,
    ) {
    }
}
