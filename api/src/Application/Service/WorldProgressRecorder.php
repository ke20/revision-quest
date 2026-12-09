<?php

declare(strict_types=1);

namespace App\Application\Service;

use App\Domain\Family\Child;
use App\Domain\Progress\WorldProgress;
use App\Domain\Progress\WorldProgressRepository;
use App\Domain\Sync\SaveData;

/**
 * Reporte une sauvegarde écrite dans l'historique par monde (WorldProgress) : le meilleur résultat de chaque monde et
 * la date de première réussite. Ce qui manque dans la sauvegarde (remise à zéro, import) ne change rien. Au plus
 * WorldProgress::MAX_PER_CHILD mondes par enfant : au-delà, un nouveau monde est ignoré, les mondes connus restent
 * mis à jour (un appareil qui inventerait des noms de chapitres ne gonfle pas la base).
 */
final readonly class WorldProgressRecorder
{
    public function __construct(
        private WorldProgressRepository $worlds,
    ) {
    }

    public function record(Child $child, SaveData $save): void
    {
        $known = [];
        foreach ($this->worlds->findByChild($child->id()) as $world) {
            $known[$world->pack()."\n".$world->world()] = $world;
        }

        foreach ($this->worldsOf($save) as [$pack, $world, $stars, $accuracy, $completed]) {
            $progress = $known[$pack."\n".$world] ?? null;
            if (!$progress instanceof WorldProgress) {
                if (\count($known) >= WorldProgress::MAX_PER_CHILD) {
                    continue;
                }
                $progress = WorldProgress::start($child, $pack, $world);
                $this->worlds->add($progress);
                $known[$pack."\n".$world] = $progress;
            }
            $progress->record($stars, $accuracy, $completed);
        }
    }

    /**
     * Les mondes d'une sauvegarde (déjà vérifiée contre le schéma ProfileSave du contrat).
     *
     * @return iterable<array{string, string, int, float, bool}>
     */
    private function worldsOf(SaveData $save): iterable
    {
        $data = json_decode($save->json, true, flags: \JSON_THROW_ON_ERROR);
        $packs = \is_array($data) && \is_array($data['state'] ?? null) && \is_array($data['state']['packs'] ?? null) ? $data['state']['packs'] : [];
        foreach ($packs as $pack => $progress) {
            $worlds = \is_array($progress) && \is_array($progress['worlds'] ?? null) ? $progress['worlds'] : [];
            foreach ($worlds as $world => $result) {
                if (!\is_array($result)) {
                    continue;
                }
                $stars = $result['stars'] ?? 0;
                $accuracy = $result['accuracy'] ?? 0;

                yield [
                    (string) $pack,
                    (string) $world,
                    \is_int($stars) ? $stars : 0,
                    \is_int($accuracy) || \is_float($accuracy) ? (float) $accuracy : 0.0,
                    true === ($result['completed'] ?? false),
                ];
            }
        }
    }
}
