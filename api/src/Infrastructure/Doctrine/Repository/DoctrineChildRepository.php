<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Repository;

use App\Domain\Account\AdultId;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\Exception\ChildNotFoundException;
use App\Domain\Family\Guardian;
use Doctrine\ORM\Query;
use Doctrine\ORM\QueryBuilder;

/**
 * @extends DoctrineRepository<Child>
 */
final readonly class DoctrineChildRepository extends DoctrineRepository implements ChildRepository
{
    public function getForGuardian(ChildId $id, AdultId $adultId): Child
    {
        $child = $this->withGuardiansOf($adultId)
            ->andWhere('c.id = :id')
            ->setParameter('id', $id->value)
            ->getQuery()
            ->getOneOrNullResult();

        return $child instanceof Child ? $child : throw ChildNotFoundException::withId($id);
    }

    public function lockForGuardian(ChildId $id, AdultId $adultId): Child
    {
        $this->entityManager->getConnection()->executeQuery('SELECT id FROM child WHERE id = :id FOR UPDATE', ['id' => $id->value]);
        $child = $this->withGuardiansOf($adultId)
            ->andWhere('c.id = :id')
            ->setParameter('id', $id->value)
            ->getQuery()
            // un enfant déjà chargé dans cette requête HTTP serait rendu tel quel, sans les parents écrits avant le verrou
            ->setHint(Query::HINT_REFRESH, true)
            ->getOneOrNullResult();

        return $child instanceof Child ? $child : throw ChildNotFoundException::withId($id);
    }

    public function lock(ChildId $id): ?Child
    {
        $this->entityManager->getConnection()->executeQuery('SELECT id FROM child WHERE id = :id FOR UPDATE', ['id' => $id->value]);
        $child = $this->createQueryBuilder('c')
            ->addSelect('g', 'a')
            ->join('c.guardians', 'g')
            ->join('g.adult', 'a')
            ->where('c.id = :id')
            ->setParameter('id', $id->value)
            ->getQuery()
            ->setHint(Query::HINT_REFRESH, true)
            ->getOneOrNullResult();

        return $child instanceof Child ? $child : null;
    }

    public function lockByGuardian(AdultId $adultId): array
    {
        $this->entityManager->getConnection()->executeQuery(
            'SELECT c.id FROM child c JOIN child_guardian g ON g.child_id = c.id WHERE g.adult_id = :adult ORDER BY c.id FOR UPDATE OF c',
            ['adult' => $adultId->value],
        );

        /** @var list<Child> */
        return $this->withGuardiansOf($adultId)
            ->orderBy('c.id', 'ASC')
            ->addOrderBy('g.createdAt', 'ASC')
            ->getQuery()
            ->setHint(Query::HINT_REFRESH, true)
            ->getResult();
    }

    public function find(ChildId $id): ?Child
    {
        return $this->findEntity($id->value);
    }

    public function findByGuardian(AdultId $adultId): array
    {
        /** @var list<Child> */
        return $this->withGuardiansOf($adultId)
            ->orderBy('c.createdAt', 'ASC')
            ->addOrderBy('c.id', 'ASC')
            ->addOrderBy('g.createdAt', 'ASC')
            ->getQuery()
            ->getResult();
    }

    public function countByGuardian(AdultId $adultId): int
    {
        return (int) $this->entityManager->createQueryBuilder()
            ->select('COUNT(IDENTITY(g.child))')
            ->from(Guardian::class, 'g')
            ->where('g.adult = :adult')
            ->setParameter('adult', $adultId->value)
            ->getQuery()
            ->getSingleScalarResult();
    }

    public function findDeletionsRequestedBefore(\DateTimeImmutable $date): array
    {
        /** @var list<Child> */
        return $this->createQueryBuilder('c')
            ->where('c.deletionRequestedAt <= :date')
            ->setParameter('date', $date)
            ->getQuery()
            ->getResult();
    }

    /**
     * Les enfants de cet adulte, chargés avec tous leurs parents et leurs comptes (une requête, pas une par enfant).
     */
    private function withGuardiansOf(AdultId $adultId): QueryBuilder
    {
        $mine = $this->entityManager->createQueryBuilder()
            ->select('1')
            ->from(Guardian::class, 'mine')
            ->where('mine.child = c')
            ->andWhere('mine.adult = :adult');

        return $this->createQueryBuilder('c')
            ->addSelect('g', 'a')
            ->join('c.guardians', 'g')
            ->join('g.adult', 'a')
            ->where($mine->expr()->exists($mine->getDQL()))
            ->setParameter('adult', $adultId->value);
    }

    public function add(Child $child): void
    {
        $this->entityManager->persist($child);
    }

    public function remove(Child $child): void
    {
        $this->entityManager->remove($child);
    }

    public function removeWithoutGuardian(): int
    {
        return (int) $this->entityManager->getConnection()->executeStatement(
            'DELETE FROM child c WHERE NOT EXISTS (SELECT 1 FROM child_guardian g WHERE g.child_id = c.id)',
        );
    }

    protected function entityClass(): string
    {
        return Child::class;
    }
}
