<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Repository;

use App\Domain\Classroom\ClassroomId;
use App\Domain\Classroom\Subject;
use App\Domain\Family\ChildId;
use App\Domain\Progress\ChildEvent;
use App\Domain\Progress\ChildEventRepository;
use App\Domain\Progress\ChildPackStats;
use App\Domain\Progress\EventType;
use App\Domain\Progress\MissedExercise;
use App\Domain\Progress\PackStats;
use App\Domain\Progress\PlayPeriod;
use Doctrine\DBAL\ArrayParameterType;
use Doctrine\DBAL\ParameterType;

/**
 * @extends DoctrineRepository<ChildEvent>
 */
final readonly class DoctrineChildEventRepository extends DoctrineRepository implements ChildEventRepository
{
    /**
     * Une seule requête, sans passer par l'unité de travail : un id déjà connu est ignoré par PostgreSQL
     * (ON CONFLICT DO NOTHING), même reçu en même temps par une autre requête.
     */
    public function addNew(array $events): int
    {
        if ([] === $events) {
            return 0;
        }
        $rows = [];
        $params = [];
        $types = [];
        foreach ($events as $event) {
            $rows[] = '(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
            $params[] = $event->id()->value;
            $params[] = $event->child()->id()->value;
            $params[] = $event->type()->value;
            $params[] = $event->occurredAt()->setTimezone(new \DateTimeZone('UTC'))->format('Y-m-d H:i:s');
            $params[] = $event->pack();
            $params[] = $event->exercise();
            $params[] = $event->given();
            $params[] = $event->world();
            $params[] = $event->seconds();
            $params[] = $event->answered();
            $params[] = $event->correct();
            $params[] = $event->createdAt()->setTimezone(new \DateTimeZone('UTC'))->format('Y-m-d H:i:s');
            $params[] = $event->updatedAt()->setTimezone(new \DateTimeZone('UTC'))->format('Y-m-d H:i:s');
            $types[] = ParameterType::STRING;
            $types[] = ParameterType::STRING;
            $types[] = ParameterType::STRING;
            $types[] = ParameterType::STRING;
            $types[] = ParameterType::STRING;
            $types[] = ParameterType::STRING;
            $types[] = ParameterType::STRING;
            $types[] = ParameterType::STRING;
            $types[] = ParameterType::INTEGER;
            $types[] = ParameterType::INTEGER;
            $types[] = ParameterType::INTEGER;
            $types[] = ParameterType::STRING;
            $types[] = ParameterType::STRING;
        }

        return (int) $this->entityManager->getConnection()->executeStatement(
            'INSERT INTO child_event (id, child_id, type, occurred_at, pack, exercise, given, world, seconds, answered, correct, created_at, updated_at) VALUES '
            .implode(', ', $rows).' ON CONFLICT (id) DO NOTHING',
            $params,
            $types,
        );
    }

    public function findMistakes(ChildId $childId, ?\DateTimeImmutable $before, int $limit, ?string $pack = null, ?\DateTimeImmutable $since = null): array
    {
        $query = $this->createQueryBuilder('event')
            ->where('event.child = :child')
            ->andWhere('event.type = :type')
            ->setParameter('child', $childId->value)
            ->setParameter('type', EventType::Mistake)
            ->orderBy('event.occurredAt', 'DESC')
            ->addOrderBy('event.id', 'DESC')
            ->setMaxResults($limit);
        if ($before instanceof \DateTimeImmutable) {
            // la colonne est en UTC : une date reçue avec un autre fuseau est convertie avant d'être comparée
            $query->andWhere('event.occurredAt < :before')->setParameter('before', $before->setTimezone(new \DateTimeZone('UTC')));
        }
        if (null !== $pack) {
            $query->andWhere('event.pack = :pack')->setParameter('pack', $pack);
        }
        if ($since instanceof \DateTimeImmutable) {
            $query->andWhere('event.occurredAt >= :since')->setParameter('since', $since->setTimezone(new \DateTimeZone('UTC')));
        }
        /** @var list<ChildEvent> $events */
        $events = $query->getQuery()->getResult();

        return $this->endOnWholeSecond($events, $limit);
    }

    /**
     * Les dates sont gardées à la seconde, et la page suivante demande celles d'avant la dernière date rendue : une page
     * pleine s'arrête avant sa dernière seconde, que la page suivante rend en entier. Une page dont toutes les erreurs
     * tombent dans la même seconde reste entière.
     *
     * @param list<ChildEvent> $events
     *
     * @return list<ChildEvent>
     */
    private function endOnWholeSecond(array $events, int $limit): array
    {
        if ([] === $events || \count($events) < $limit) {
            return $events;
        }
        $last = $events[\count($events) - 1]->occurredAt()->getTimestamp();
        $kept = array_values(array_filter($events, static fn (ChildEvent $event): bool => $event->occurredAt()->getTimestamp() !== $last));

        return [] === $kept ? $events : $kept;
    }

    public function statsByPack(ChildId $childId, ?\DateTimeImmutable $since, ?\DateTimeImmutable $until, ?array $subjects = null): array
    {
        [$inSubjects, $params, $types] = $this->subjects($subjects, 'pack');
        $rows = $this->entityManager->getConnection()->fetchAllAssociative(
            <<<SQL
                WITH events AS (
                    SELECT * FROM child_event
                    WHERE child_id = :child AND occurred_at >= :since AND occurred_at < :until {$inSubjects}
                ), repeated AS (
                    SELECT pack, COUNT(*) AS exercises FROM (
                        SELECT pack FROM events WHERE type = :mistake GROUP BY pack, exercise HAVING COUNT(*) >= 2
                    ) twice GROUP BY pack
                )
                SELECT events.pack,
                    COUNT(*) FILTER (WHERE type = :mistake) AS mistakes,
                    COALESCE(MAX(repeated.exercises), 0) AS repeated,
                    COALESCE(SUM(answered) FILTER (WHERE type = :session), 0) AS answered,
                    COALESCE(SUM(correct) FILTER (WHERE type = :session), 0) AS correct,
                    COALESCE(SUM(seconds) FILTER (WHERE type = :session), 0) AS seconds
                FROM events LEFT JOIN repeated ON repeated.pack = events.pack
                GROUP BY events.pack
                ORDER BY MAX(events.occurred_at) DESC
                LIMIT :max
                SQL,
            [
                'child' => $childId->value,
                'since' => $this->utc($since),
                // sans fin : la date « infinity » de PostgreSQL, après toutes les autres
                'until' => $until instanceof \DateTimeImmutable ? $this->utc($until) : 'infinity',
                'mistake' => EventType::Mistake->value,
                'session' => EventType::Session->value,
                'max' => ChildEvent::MAX_CHAPTERS_IN_STATS,
                ...$params,
            ],
            $types,
        );

        $stats = [];
        foreach ($rows as $row) {
            $stats[(string) $row['pack']] = self::packStats($row);
        }
        // les plus récents ont été gardés ; rendus par chemin, dans un ordre stable
        ksort($stats);

        return $stats;
    }

    public function playTimeSince(ChildId $childId, ?\DateTimeImmutable $since): array
    {
        $rows = $this->entityManager->getConnection()->fetchAllKeyValue(
            <<<'SQL'
                SELECT to_char((occurred_at AT TIME ZONE 'UTC') AT TIME ZONE :zone, 'YYYY-MM-DD') AS day, SUM(seconds)
                FROM child_event
                WHERE child_id = :child AND type = :type AND occurred_at >= :since
                GROUP BY day
                ORDER BY day
                SQL,
            [
                'zone' => PlayPeriod::TIME_ZONE,
                'child' => $childId->value,
                'type' => EventType::Session->value,
                // les dates sont gardées en UTC
                'since' => ($since ?? new \DateTimeImmutable('@0'))->setTimezone(new \DateTimeZone('UTC'))->format('Y-m-d H:i:s'),
            ],
        );

        $playTime = [];
        foreach ($rows as $day => $seconds) {
            $playTime[(string) $day] = (int) $seconds;
        }

        return $playTime;
    }

    public function playTimeByDay(ChildId $childId, int $days, ?\DateTimeImmutable $since = null, ?array $subjects = null): array
    {
        [$inSubjects, $params, $types] = $this->subjects($subjects, 'pack');
        $rows = $this->entityManager->getConnection()->fetchAllKeyValue(
            <<<SQL
                SELECT to_char((occurred_at AT TIME ZONE 'UTC') AT TIME ZONE :zone, 'YYYY-MM-DD') AS day, SUM(seconds)
                FROM child_event
                WHERE child_id = :child AND type = :type AND occurred_at >= :since {$inSubjects}
                GROUP BY day
                ORDER BY day DESC
                LIMIT :days
                SQL,
            [
                'zone' => PlayPeriod::TIME_ZONE,
                'child' => $childId->value,
                'type' => EventType::Session->value,
                'since' => $this->utc($since),
                'days' => $days,
                ...$params,
            ],
            ['days' => ParameterType::INTEGER, ...$types],
        );

        $playTime = [];
        foreach ($rows as $day => $seconds) {
            $playTime[(string) $day] = (int) $seconds;
        }

        return $playTime;
    }

    public function statsByClassroomChild(ClassroomId $classroomId, ?array $subjects, ?\DateTimeImmutable $since): array
    {
        [$inSubjects, $params, $types] = $this->subjects($subjects, 'e.pack');
        $rows = $this->entityManager->getConnection()->fetchAllAssociative(
            <<<SQL
                WITH events AS (
                    SELECT e.child_id, e.type, e.pack, e.exercise, e.answered, e.correct, e.seconds
                    FROM child_event e
                    JOIN classroom_child m ON m.child_id = e.child_id AND m.classroom_id = :classroom
                    WHERE e.occurred_at >= GREATEST(m.created_at, CAST(:since AS TIMESTAMP)) {$inSubjects}
                ), repeated AS (
                    SELECT child_id, pack, COUNT(*) AS exercises FROM (
                        SELECT child_id, pack FROM events WHERE type = :mistake GROUP BY child_id, pack, exercise HAVING COUNT(*) >= 2
                    ) twice GROUP BY child_id, pack
                )
                SELECT events.child_id, events.pack,
                    COUNT(*) FILTER (WHERE type = :mistake) AS mistakes,
                    COALESCE(MAX(repeated.exercises), 0) AS repeated,
                    COALESCE(SUM(answered) FILTER (WHERE type = :session), 0) AS answered,
                    COALESCE(SUM(correct) FILTER (WHERE type = :session), 0) AS correct,
                    COALESCE(SUM(seconds) FILTER (WHERE type = :session), 0) AS seconds
                FROM events LEFT JOIN repeated ON repeated.child_id = events.child_id AND repeated.pack = events.pack
                GROUP BY events.child_id, events.pack
                ORDER BY events.child_id, events.pack
                SQL,
            [
                'classroom' => $classroomId->value,
                'since' => $this->utc($since),
                'mistake' => EventType::Mistake->value,
                'session' => EventType::Session->value,
                ...$params,
            ],
            $types,
        );

        return array_map(static fn (array $row): ChildPackStats => new ChildPackStats(ChildId::fromString((string) $row['child_id']), self::packStats($row)), $rows);
    }

    public function missedByClassroom(ClassroomId $classroomId, ?array $subjects, ?\DateTimeImmutable $since, int $perPack): array
    {
        [$inSubjects, $params, $types] = $this->subjects($subjects, 'e.pack');
        $rows = $this->entityManager->getConnection()->fetchAllAssociative(
            <<<SQL
                WITH missed AS (
                    SELECT e.pack, e.exercise, COUNT(DISTINCT e.child_id) AS children, COUNT(*) AS mistakes
                    FROM child_event e
                    JOIN classroom_child m ON m.child_id = e.child_id AND m.classroom_id = :classroom
                    WHERE e.type = :mistake AND e.occurred_at >= GREATEST(m.created_at, CAST(:since AS TIMESTAMP)) {$inSubjects}
                    GROUP BY e.pack, e.exercise
                ), ranked AS (
                    SELECT missed.*, ROW_NUMBER() OVER (PARTITION BY pack ORDER BY children DESC, mistakes DESC, exercise) AS place
                    FROM missed
                )
                SELECT pack, exercise, children, mistakes FROM ranked WHERE place <= :perPack ORDER BY pack, place
                SQL,
            [
                'classroom' => $classroomId->value,
                'since' => $this->utc($since),
                'mistake' => EventType::Mistake->value,
                'perPack' => $perPack,
                ...$params,
            ],
            ['perPack' => ParameterType::INTEGER, ...$types],
        );

        return array_map(static fn (array $row): MissedExercise => new MissedExercise((string) $row['pack'], (string) $row['exercise'], (int) $row['children'], (int) $row['mistakes']), $rows);
    }

    public function lastPlayedByClassroom(ClassroomId $classroomId, ?array $subjects): array
    {
        [$inSubjects, $params, $types] = $this->subjects($subjects, 'e.pack');
        $rows = $this->entityManager->getConnection()->fetchAllKeyValue(
            <<<SQL
                SELECT e.child_id, to_char((MAX(e.occurred_at) AT TIME ZONE 'UTC') AT TIME ZONE :zone, 'YYYY-MM-DD')
                FROM child_event e
                JOIN classroom_child m ON m.child_id = e.child_id AND m.classroom_id = :classroom
                WHERE e.type = :session AND e.occurred_at >= m.created_at {$inSubjects}
                GROUP BY e.child_id
                SQL,
            ['zone' => PlayPeriod::TIME_ZONE, 'classroom' => $classroomId->value, 'session' => EventType::Session->value, ...$params],
            $types,
        );

        $days = [];
        foreach ($rows as $childId => $day) {
            $days[(string) $childId] = (string) $day;
        }

        return $days;
    }

    /**
     * La condition sur les matières (2e segment du chemin du chapitre), à ajouter après un WHERE : vide pour toutes.
     *
     * @param list<Subject>|null $subjects
     *
     * @return array{string, array<string, list<string>>, array<string, ArrayParameterType>}
     */
    private function subjects(?array $subjects, string $column): array
    {
        if (null === $subjects) {
            return ['', [], []];
        }

        return [
            \sprintf("AND split_part(%s, '/', 2) IN (:subjects)", $column),
            ['subjects' => array_map(static fn (Subject $subject): string => $subject->value, $subjects)],
            ['subjects' => ArrayParameterType::STRING],
        ];
    }

    /**
     * Une date pour une colonne gardée en UTC ; null : depuis toujours.
     */
    private function utc(?\DateTimeImmutable $date): string
    {
        return ($date ?? new \DateTimeImmutable('@0'))->setTimezone(new \DateTimeZone('UTC'))->format('Y-m-d H:i:s');
    }

    /**
     * @param array<string, mixed> $row
     */
    private static function packStats(array $row): PackStats
    {
        return new PackStats((string) $row['pack'], (int) $row['mistakes'], (int) $row['repeated'], (int) $row['answered'], (int) $row['correct'], (int) $row['seconds']);
    }

    public function findByChild(ChildId $childId): array
    {
        /** @var list<ChildEvent> */
        return $this->createQueryBuilder('event')
            ->where('event.child = :child')
            ->setParameter('child', $childId->value)
            ->orderBy('event.occurredAt', 'ASC')
            ->addOrderBy('event.id', 'ASC')
            ->getQuery()
            ->getResult();
    }

    protected function entityClass(): string
    {
        return ChildEvent::class;
    }
}
