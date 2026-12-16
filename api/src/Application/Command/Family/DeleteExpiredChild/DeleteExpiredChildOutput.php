<?php

declare(strict_types=1);

namespace App\Application\Command\Family\DeleteExpiredChild;

use App\Application\Bus\Output;

final readonly class DeleteExpiredChildOutput implements Output
{
    public function __construct(
        public bool $deleted,
    ) {
    }
}
