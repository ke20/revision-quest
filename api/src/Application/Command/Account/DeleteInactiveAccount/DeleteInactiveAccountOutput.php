<?php

declare(strict_types=1);

namespace App\Application\Command\Account\DeleteInactiveAccount;

use App\Application\Bus\Output;

final readonly class DeleteInactiveAccountOutput implements Output
{
    public function __construct(
        public bool $deleted,
    ) {
    }
}
