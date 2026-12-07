<?php

declare(strict_types=1);

namespace App\Application\Query\Sync\GetSave;

use App\Application\Bus\Output;
use App\Application\Query\Sync\SaveOutput;

/**
 * La copie du serveur, ou null si l'enfant n'a encore rien écrit (version 0).
 */
final readonly class GetSaveOutput implements Output
{
    public function __construct(
        public ?SaveOutput $save,
    ) {
    }
}
