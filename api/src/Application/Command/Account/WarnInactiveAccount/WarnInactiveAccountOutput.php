<?php

declare(strict_types=1);

namespace App\Application\Command\Account\WarnInactiveAccount;

use App\Application\Bus\Output;

final readonly class WarnInactiveAccountOutput implements Output
{
    public function __construct(
        public bool $warned,
    ) {
    }
}
