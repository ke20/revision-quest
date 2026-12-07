<?php

declare(strict_types=1);

namespace App\Application\Command\Sync\PutSave;

use App\Application\Bus\CommandInput;
use App\Application\Bus\ExclusiveInput;
use App\Domain\Device\DeviceKey;
use App\Domain\Family\ChildId;
use App\Domain\Sync\SaveData;

/**
 * Écrire la sauvegarde fusionnée par le jeu. $baseVersion : la version lue avant de fusionner (0 : rien sur le
 * serveur).
 *
 * @implements CommandInput<PutSaveOutput>
 */
final readonly class PutSaveInput implements CommandInput, ExclusiveInput
{
    public function __construct(
        public DeviceKey $deviceKey,
        public ChildId $childId,
        public int $baseVersion,
        public SaveData $data,
    ) {
    }

    /**
     * Les écritures d'un même enfant, depuis tous ses appareils, passent l'une après l'autre : chacune compare sa
     * version à la dernière écrite.
     */
    public function lockKey(): string
    {
        return 'save:'.$this->childId->value;
    }
}
