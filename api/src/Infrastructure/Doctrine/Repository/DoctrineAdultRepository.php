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

    public function findByEmail(Email $email): ?Adult
    {
        return $this->repository()->findOneBy(['email' => $email->value]);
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
