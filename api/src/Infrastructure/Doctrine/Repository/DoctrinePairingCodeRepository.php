<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Repository;

use App\Domain\Device\PairingCode;
use App\Domain\Device\PairingCodeRepository;

/**
 * @extends DoctrineRepository<PairingCode>
 */
final readonly class DoctrinePairingCodeRepository extends DoctrineRepository implements PairingCodeRepository
{
    public function findByHash(string $codeHash): ?PairingCode
    {
        return $this->repository()->findOneBy(['codeHash' => $codeHash]);
    }

    public function add(PairingCode $code): void
    {
        $this->entityManager->persist($code);
    }

    public function remove(PairingCode $code): void
    {
        $this->entityManager->remove($code);
    }

    protected function entityClass(): string
    {
        return PairingCode::class;
    }
}
