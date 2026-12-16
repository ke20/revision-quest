<?php

declare(strict_types=1);

namespace App\Domain\Progress;

use App\Domain\Classroom\ClassroomId;
use App\Domain\Classroom\Subject;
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
     * @return list<ChildEvent> les erreurs, de la plus récente à la plus ancienne, avant $before s'il est donné ;
     *                          d'un seul chapitre si $pack est donné, depuis $since s'il est donné
     */
    public function findMistakes(ChildId $childId, ?\DateTimeImmutable $before, int $limit, ?string $pack = null, ?\DateTimeImmutable $since = null): array;

    /**
     * Les chapitres qui ont des événements entre $since (null : depuis toujours) et $until (exclu ; null : sans fin,
     * comme le temps de jeu, qui compte aussi un appareil en avance) : ChildEvent::MAX_CHAPTERS_IN_STATS au plus, les
     * plus récemment joués.
     *
     * @param list<Subject>|null $subjects seulement les chapitres de ces matières (null : toutes)
     *
     * @return array<string, PackStats> par chemin de chapitre
     */
    public function statsByPack(ChildId $childId, ?\DateTimeImmutable $since, ?\DateTimeImmutable $until, ?array $subjects = null): array;

    /**
     * Le temps de jeu par jour joué depuis $since (null : depuis toujours), jour à Paris. Les événements ne sont jamais
     * datés de plus d'un jour avant la création de l'enfant (RecordEvents) : le nombre de jours reste borné.
     *
     * @return array<string, int> secondes par jour (`2026-12-07`), du plus ancien au plus récent
     */
    public function playTimeSince(ChildId $childId, ?\DateTimeImmutable $since): array;

    /**
     * Le temps de jeu par jour (jour à Paris ; une session compte pour le jour où elle commence) : les $days derniers
     * jours joués, depuis $since s'il est donné, dans ces matières si elles sont données.
     *
     * @param list<Subject>|null $subjects
     *
     * @return array<string, int> secondes par jour (`2026-12-07`), du plus récent au plus ancien
     */
    public function playTimeByDay(ChildId $childId, int $days, ?\DateTimeImmutable $since = null, ?array $subjects = null): array;

    /**
     * Par élève de la classe et par chapitre de ces matières : les événements depuis $since (null : depuis toujours),
     * jamais d'avant le rattachement de l'élève.
     *
     * @param list<Subject>|null $subjects null : toutes
     *
     * @return list<ChildPackStats>
     */
    public function statsByClassroomChild(ClassroomId $classroomId, ?array $subjects, ?\DateTimeImmutable $since): array;

    /**
     * Par chapitre, les $perPack exercices ratés par le plus d'élèves de la classe (puis par le plus d'erreurs), avec
     * les mêmes bornes que statsByClassroomChild().
     *
     * @param list<Subject>|null $subjects null : toutes
     *
     * @return list<MissedExercise> par chapitre, puis du plus raté au moins raté
     */
    public function missedByClassroom(ClassroomId $classroomId, ?array $subjects, ?\DateTimeImmutable $since, int $perPack): array;

    /**
     * Le dernier jour joué (jour à Paris) par chaque élève de la classe dans ces matières, depuis son rattachement.
     *
     * @param list<Subject>|null $subjects null : toutes
     *
     * @return array<string, string> jour (`2026-12-07`) par id d'enfant ; un élève qui n'a pas joué n'y est pas
     */
    public function lastPlayedByClassroom(ClassroomId $classroomId, ?array $subjects): array;

    /**
     * @return list<ChildEvent> tous les événements, du plus ancien au plus récent (export)
     */
    public function findByChild(ChildId $childId): array;
}
