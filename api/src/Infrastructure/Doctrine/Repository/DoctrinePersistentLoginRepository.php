<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Repository;

use App\Domain\Account\PersistentLogin;
use App\Domain\Account\PersistentLoginRepository;

/**
 * @extends DoctrineRepository<PersistentLogin>
 */
final readonly class DoctrinePersistentLoginRepository extends DoctrineRepository implements PersistentLoginRepository
{
    public function findBySeriesHash(string $seriesHash): ?PersistentLogin
    {
        return $this->repository()->findOneBy(['seriesHash' => $seriesHash]);
    }

    public function add(PersistentLogin $login): void
    {
        $this->entityManager->persist($login);
    }

    public function remove(PersistentLogin $login): void
    {
        $this->entityManager->remove($login);
    }

    public function removeUnusedSince(\DateTimeImmutable $date): int
    {
        return (int) $this->entityManager->getConnection()->executeStatement('DELETE FROM persistent_login WHERE last_used_at <= :date', ['date' => $date], ['date' => 'datetime_immutable']);
    }

    protected function entityClass(): string
    {
        return PersistentLogin::class;
    }
}
