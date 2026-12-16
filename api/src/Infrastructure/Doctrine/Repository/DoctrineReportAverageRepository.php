<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Repository;

use App\Domain\Family\ChildId;
use App\Domain\Grade\GradeSubject;
use App\Domain\Grade\ReportAverage;
use App\Domain\Grade\ReportAverageRepository;
use App\Domain\Grade\SchoolYear;

/**
 * @extends DoctrineRepository<ReportAverage>
 */
final readonly class DoctrineReportAverageRepository extends DoctrineRepository implements ReportAverageRepository
{
    public function find(ChildId $childId, SchoolYear $year, int $period, GradeSubject $subject): ?ReportAverage
    {
        $average = $this->createQueryBuilder('r')
            ->where('r.child = :child')
            ->andWhere('r.schoolYear = :year')
            ->andWhere('r.period = :period')
            ->andWhere('r.subject = :subject')
            ->setParameter('child', $childId->value)
            ->setParameter('year', $year->value)
            ->setParameter('period', $period)
            ->setParameter('subject', $subject->value)
            ->getQuery()
            ->getOneOrNullResult();

        return $average instanceof ReportAverage ? $average : null;
    }

    public function findByChildAndYear(ChildId $childId, SchoolYear $year): array
    {
        /** @var list<ReportAverage> */
        return $this->createQueryBuilder('r')
            ->where('r.child = :child')
            ->andWhere('r.schoolYear = :year')
            ->setParameter('child', $childId->value)
            ->setParameter('year', $year->value)
            ->orderBy('r.subject', 'ASC')
            ->addOrderBy('r.period', 'ASC')
            ->getQuery()
            ->getResult();
    }

    public function yearsOf(ChildId $childId): array
    {
        /** @var list<int> */
        return array_map(intval(...), $this->createQueryBuilder('r')
            ->select('DISTINCT r.schoolYear')
            ->where('r.child = :child')
            ->setParameter('child', $childId->value)
            ->getQuery()
            ->getSingleColumnResult());
    }

    public function add(ReportAverage $average): void
    {
        $this->entityManager->persist($average);
    }

    public function remove(ReportAverage $average): void
    {
        $this->entityManager->remove($average);
    }

    protected function entityClass(): string
    {
        return ReportAverage::class;
    }
}
