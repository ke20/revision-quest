<?php

declare(strict_types=1);

namespace App\Application\Command\Family\DeleteExpiredChildren;

use App\Application\Bus\Output;

final readonly class DeleteExpiredChildrenOutput implements Output
{
    public function __construct(
        public int $deleted,
    ) {
    }
}
