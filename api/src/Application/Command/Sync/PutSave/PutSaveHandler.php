<?php

declare(strict_types=1);

namespace App\Application\Command\Sync\PutSave;

use App\Application\Bus\CommandHandler;
use App\Application\Query\Sync\SaveOutput;
use App\Application\Service\DeviceLocator;
use App\Application\Service\WorldProgressRecorder;
use App\Domain\Sync\ChildSave;
use App\Domain\Sync\ChildSaveRepository;

/**
 * Écrit la sauvegarde d'un enfant relié à cet appareil (et déverrouillé si son code est demandé), seulement si
 * $baseVersion est la version actuelle. Le serveur ne fusionne jamais : en cas de conflit, il rend sa copie et le jeu
 * refusionne. Une écriture prolonge le déverrouillage, date la synchronisation de l'appareil et complète l'historique
 * par monde (WorldProgressRecorder).
 */
final readonly class PutSaveHandler implements CommandHandler
{
    public function __construct(
        private DeviceLocator $locator,
        private ChildSaveRepository $saves,
        private WorldProgressRecorder $worlds,
    ) {
    }

    public function __invoke(PutSaveInput $input): PutSaveOutput
    {
        $device = $this->locator->get($input->deviceKey);
        $device->assertUnlocked($input->childId);

        $save = $this->saves->findByChild($input->childId);
        if (!$save instanceof ChildSave) {
            // rien sur le serveur : rien à perdre, la copie du jeu devient la version 1 (même avec une $baseVersion
            // ancienne, qu'un conflit ne pourrait pas corriger sans copie à rendre)
            $save = ChildSave::first($device->linkOf($input->childId)->child(), $input->data);
            $this->saves->add($save);
        } elseif (!$save->write($input->baseVersion, $input->data)) {
            return new PutSaveOutput(false, SaveOutput::of($save));
        }
        $device->recordSync($input->childId);
        $this->worlds->record($save->child(), $input->data);

        return new PutSaveOutput(true, SaveOutput::of($save));
    }
}
