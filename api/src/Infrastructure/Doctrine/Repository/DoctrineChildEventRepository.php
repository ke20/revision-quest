<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Repository;

use App\Domain\Family\ChildId;
use App\Domain\Progress\ChildEvent;
use App\Domain\Progress\ChildEventRepository;
use App\Domain\Progress\EventType;
use App\Domain\Progress\PackStats;
use App\Domain\Progress\PlayPeriod;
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

    public function statsByPack(ChildId $childId, ?\DateTimeImmutable $since, ?\DateTimeImmutable $until): array
    {
        $utc = new \DateTimeZone('UTC');
        $rows = $this->entityManager->getConnection()->fetchAllAssociative(
            <<<'SQL'
                WITH events AS (
                    SELECT * FROM child_event
                    WHERE child_id = :child AND occurred_at >= :since AND occurred_at < :until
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
                SQL,
            [
                'child' => $childId->value,
                // les dates sont gardées en UTC
                'since' => ($since ?? new \DateTimeImmutable('@0'))->setTimezone($utc)->format('Y-m-d H:i:s'),
                // sans fin : la date « infinity » de PostgreSQL, après toutes les autres
                'until' => $until?->setTimezone($utc)->format('Y-m-d H:i:s') ?? 'infinity',
                'mistake' => EventType::Mistake->value,
                'session' => EventType::Session->value,
            ],
        );

        $stats = [];
        foreach ($rows as $row) {
            $pack = (string) $row['pack'];
            $stats[$pack] = new PackStats($pack, (int) $row['mistakes'], (int) $row['repeated'], (int) $row['answered'], (int) $row['correct'], (int) $row['seconds']);
        }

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

    public function playTimeByDay(ChildId $childId, int $days): array
    {
        $rows = $this->entityManager->getConnection()->fetchAllKeyValue(
            <<<'SQL'
                SELECT to_char((occurred_at AT TIME ZONE 'UTC') AT TIME ZONE :zone, 'YYYY-MM-DD') AS day, SUM(seconds)
                FROM child_event
                WHERE child_id = :child AND type = :type
                GROUP BY day
                ORDER BY day DESC
                LIMIT :days
                SQL,
            ['zone' => PlayPeriod::TIME_ZONE, 'child' => $childId->value, 'type' => EventType::Session->value, 'days' => $days],
            ['days' => ParameterType::INTEGER],
        );

        $playTime = [];
        foreach ($rows as $day => $seconds) {
            $playTime[(string) $day] = (int) $seconds;
        }

        return $playTime;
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
