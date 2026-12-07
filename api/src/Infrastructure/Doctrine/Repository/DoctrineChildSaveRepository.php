<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Repository;

use App\Domain\Family\ChildId;
use App\Domain\Sync\ChildSave;
use App\Domain\Sync\ChildSaveRepository;

/**
 * @extends DoctrineRepository<ChildSave>
 */
final readonly class DoctrineChildSaveRepository extends DoctrineRepository implements ChildSaveRepository
{
    public function findByChild(ChildId $childId): ?ChildSave
    {
        return $this->findEntity($childId->value);
    }

    public function add(ChildSave $save): void
    {
        $this->entityManager->persist($save);
    }

    protected function entityClass(): string
    {
        return ChildSave::class;
    }
}
