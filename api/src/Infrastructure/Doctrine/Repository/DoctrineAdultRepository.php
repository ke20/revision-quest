<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Repository;

use App\Domain\Account\Adult;
use App\Domain\Account\AdultId;
use App\Domain\Account\AdultRepository;
use App\Domain\Account\Exception\AdultNotFoundException;
use App\Domain\Shared\Email;

/**
 * @extends DoctrineRepository<Adult>
 */
final readonly class DoctrineAdultRepository extends DoctrineRepository implements AdultRepository
{
    public function get(AdultId $id): Adult
    {
        return $this->findEntity($id->value) ?? throw AdultNotFoundException::withId($id);
    }

    public function find(AdultId $id): ?Adult
    {
        return $this->findEntity($id->value);
    }

    public function findByEmail(Email $email): ?Adult
    {
        return $this->repository()->findOneBy(['email' => $email->value]);
    }

    public function lock(AdultId $id): ?Adult
    {
        $this->entityManager->getConnection()->executeQuery('SELECT id FROM adult WHERE id = :id FOR UPDATE', ['id' => $id->value]);
        $adult = $this->findEntity($id->value);
        if ($adult instanceof Adult) {
            $this->entityManager->refresh($adult);
        }

        return $adult;
    }

    public function findLoggedInBefore(\DateTimeImmutable $date): array
    {
        /** @var list<Adult> */
        return $this->createQueryBuilder('a')
            ->where('a.lastLoginAt < :date')
            ->setParameter('date', $date)
            ->getQuery()
            ->getResult();
    }

    public function add(Adult $adult): void
    {
        $this->entityManager->persist($adult);
    }

    public function remove(Adult $adult): void
    {
        $this->entityManager->remove($adult);
    }

    protected function entityClass(): string
    {
        return Adult::class;
    }
}
