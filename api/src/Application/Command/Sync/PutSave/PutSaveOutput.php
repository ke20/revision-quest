<?php

declare(strict_types=1);

namespace App\Application\Command\Sync\PutSave;

use App\Application\Bus\Output;
use App\Application\Query\Sync\SaveOutput;

/**
 * Écrite ($written) : la nouvelle copie. Sinon la copie a changé sur un autre appareil : la copie actuelle, à fusionner.
 * Un conflit n'est pas une exception : c'est une réponse attendue, que le jeu traite.
 */
final readonly class PutSaveOutput implements Output
{
    public function __construct(
        public bool $written,
        public SaveOutput $save,
    ) {
    }
}
