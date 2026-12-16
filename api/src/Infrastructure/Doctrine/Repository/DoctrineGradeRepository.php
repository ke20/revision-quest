<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Repository;

use App\Domain\Family\ChildId;
use App\Domain\Grade\Exception\GradeNotFoundException;
use App\Domain\Grade\Grade;
use App\Domain\Grade\GradeId;
use App\Domain\Grade\GradeRepository;
use App\Domain\Grade\SchoolYear;

/**
 * @extends DoctrineRepository<Grade>
 */
final readonly class DoctrineGradeRepository extends DoctrineRepository implements GradeRepository
{
    public function getForChild(GradeId $id, ChildId $childId): Grade
    {
        $grade = $this->createQueryBuilder('g')
            ->where('g.id = :id')
            ->andWhere('g.child = :child')
            ->setParameter('id', $id->value)
            ->setParameter('child', $childId->value)
            ->getQuery()
            ->getOneOrNullResult();

        return $grade instanceof Grade ? $grade : throw GradeNotFoundException::withId($id);
    }

    public function findByChildAndYear(ChildId $childId, SchoolYear $year): array
    {
        /** @var list<Grade> */
        return $this->createQueryBuilder('g')
            ->where('g.child = :child')
            ->andWhere('g.schoolYear = :year')
            ->setParameter('child', $childId->value)
            ->setParameter('year', $year->value)
            ->orderBy('g.date', 'ASC')
            ->addOrderBy('g.createdAt', 'ASC')
            ->addOrderBy('g.id', 'ASC')
            ->getQuery()
            ->getResult();
    }

    public function countByChildAndYear(ChildId $childId, SchoolYear $year): int
    {
        return (int) $this->createQueryBuilder('g')
            ->select('COUNT(g.id)')
            ->where('g.child = :child')
            ->andWhere('g.schoolYear = :year')
            ->setParameter('child', $childId->value)
            ->setParameter('year', $year->value)
            ->getQuery()
            ->getSingleScalarResult();
    }

    public function yearsOf(ChildId $childId): array
    {
        /** @var list<int> */
        return array_map(intval(...), $this->createQueryBuilder('g')
            ->select('DISTINCT g.schoolYear')
            ->where('g.child = :child')
            ->setParameter('child', $childId->value)
            ->getQuery()
            ->getSingleColumnResult());
    }

    public function add(Grade $grade): void
    {
        $this->entityManager->persist($grade);
    }

    public function remove(Grade $grade): void
    {
        $this->entityManager->remove($grade);
    }

    protected function entityClass(): string
    {
        return Grade::class;
    }
}
