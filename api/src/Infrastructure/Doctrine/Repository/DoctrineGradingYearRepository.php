<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Repository;

use App\Domain\Family\ChildId;
use App\Domain\Grade\GradingYear;
use App\Domain\Grade\GradingYearRepository;
use App\Domain\Grade\SchoolYear;

/**
 * @extends DoctrineRepository<GradingYear>
 */
final readonly class DoctrineGradingYearRepository extends DoctrineRepository implements GradingYearRepository
{
    public function find(ChildId $childId, SchoolYear $year): ?GradingYear
    {
        $gradingYear = $this->createQueryBuilder('y')
            ->where('y.child = :child')
            ->andWhere('y.schoolYear = :year')
            ->setParameter('child', $childId->value)
            ->setParameter('year', $year->value)
            ->getQuery()
            ->getOneOrNullResult();

        return $gradingYear instanceof GradingYear ? $gradingYear : null;
    }

    public function yearsOf(ChildId $childId): array
    {
        /** @var list<int> */
        return array_map(intval(...), $this->createQueryBuilder('y')
            ->select('y.schoolYear')
            ->where('y.child = :child')
            ->setParameter('child', $childId->value)
            ->getQuery()
            ->getSingleColumnResult());
    }

    public function add(GradingYear $year): void
    {
        $this->entityManager->persist($year);
    }

    protected function entityClass(): string
    {
        return GradingYear::class;
    }
}
