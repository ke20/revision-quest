<?php

declare(strict_types=1);

namespace App\Domain\Progress;

use App\Domain\Family\ChildId;

interface ChildEventRepository
{
    /**
     * Enregistre les événements pas encore reçus (même id : ignoré, même pour un autre enfant).
     *
     * @param list<ChildEvent> $events
     *
     * @return int le nombre d'événements nouveaux
     */
    public function addNew(array $events): int;

    /**
     * @return list<ChildEvent> les erreurs, de la plus récente à la plus ancienne, avant $before s'il est donné
     */
    public function findMistakes(ChildId $childId, ?\DateTimeImmutable $before, int $limit): array;

    /**
     * Le temps de jeu par jour (jour à Paris ; une session compte pour le jour où elle commence).
     *
     * @return array<string, int> secondes par jour (`2026-12-07`), du plus récent au plus ancien
     */
    public function playTimeByDay(ChildId $childId, int $days): array;

    /**
     * @return list<ChildEvent> tous les événements, du plus ancien au plus récent (export)
     */
    public function findByChild(ChildId $childId): array;
}
