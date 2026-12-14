<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Repository;

use App\Domain\Device\ClassPostCode;
use App\Domain\Device\ClassPostCodeRepository;

/**
 * @extends DoctrineRepository<ClassPostCode>
 */
final readonly class DoctrineClassPostCodeRepository extends DoctrineRepository implements ClassPostCodeRepository
{
    public function findByHash(string $codeHash): ?ClassPostCode
    {
        return $this->repository()->findOneBy(['codeHash' => $codeHash]);
    }

    public function add(ClassPostCode $code): void
    {
        $this->entityManager->persist($code);
    }

    public function remove(ClassPostCode $code): void
    {
        $this->entityManager->remove($code);
    }

    protected function entityClass(): string
    {
        return ClassPostCode::class;
    }
}
