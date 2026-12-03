<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Repository;

use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\EntityRepository;
use Doctrine\ORM\QueryBuilder;

/**
 * Base des repositories Doctrine : l'entité est nommée une fois, dans entityClass().
 *
 * @template T of object
 */
abstract readonly class DoctrineRepository
{
    public function __construct(
        protected EntityManagerInterface $entityManager,
    ) {
    }

    /**
     * @return class-string<T>
     */
    abstract protected function entityClass(): string;

    /**
     * @return EntityRepository<T>
     */
    protected function repository(): EntityRepository
    {
        return $this->entityManager->getRepository($this->entityClass());
    }

    /**
     * @return T|null
     */
    protected function findEntity(string $id): ?object
    {
        return $this->entityManager->find($this->entityClass(), $id);
    }

    protected function createQueryBuilder(string $alias): QueryBuilder
    {
        return $this->repository()->createQueryBuilder($alias);
    }
}
