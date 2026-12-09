<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Repository;

use App\Domain\Family\ChildId;
use App\Domain\Progress\ChildEvent;
use App\Domain\Progress\ChildEventRepository;
use App\Domain\Progress\EventType;
use Doctrine\DBAL\ParameterType;

/**
 * @extends DoctrineRepository<ChildEvent>
 */
final readonly class DoctrineChildEventRepository extends DoctrineRepository implements ChildEventRepository
{
    /** Le jour d'un événement : à Paris (les dates sont gardées en UTC). */
    private const string TIME_ZONE = 'Europe/Paris';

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
            $rows[] = '(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
            $params[] = $event->id()->value;
            $params[] = $event->child()->id()->value;
            $params[] = $event->type()->value;
            $params[] = $event->occurredAt()->setTimezone(new \DateTimeZone('UTC'))->format('Y-m-d H:i:s');
            $params[] = $event->pack();
            $params[] = $event->exercise();
            $params[] = $event->given();
            $params[] = $event->world();
            $params[] = $event->seconds();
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
            $types[] = ParameterType::STRING;
            $types[] = ParameterType::STRING;
        }

        return (int) $this->entityManager->getConnection()->executeStatement(
            'INSERT INTO child_event (id, child_id, type, occurred_at, pack, exercise, given, world, seconds, created_at, updated_at) VALUES '
            .implode(', ', $rows).' ON CONFLICT (id) DO NOTHING',
            $params,
            $types,
        );
    }

    public function findMistakes(ChildId $childId, ?\DateTimeImmutable $before, int $limit): array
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
            ['zone' => self::TIME_ZONE, 'child' => $childId->value, 'type' => EventType::Session->value, 'days' => $days],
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
