<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Repository;

use App\Domain\Family\ChildId;
use App\Domain\Progress\WorldProgress;
use App\Domain\Progress\WorldProgressRepository;

/**
 * @extends DoctrineRepository<WorldProgress>
 */
final readonly class DoctrineWorldProgressRepository extends DoctrineRepository implements WorldProgressRepository
{
    public function findByChild(ChildId $childId): array
    {
        /** @var list<WorldProgress> */
        return $this->createQueryBuilder('progress')
            ->where('progress.child = :child')
            ->setParameter('child', $childId->value)
            ->orderBy('progress.updatedAt', 'DESC')
            ->addOrderBy('progress.pack', 'ASC')
            ->addOrderBy('progress.world', 'ASC')
            ->getQuery()
            ->getResult();
    }

    public function add(WorldProgress $progress): void
    {
        $this->entityManager->persist($progress);
    }

    protected function entityClass(): string
    {
        return WorldProgress::class;
    }
}
