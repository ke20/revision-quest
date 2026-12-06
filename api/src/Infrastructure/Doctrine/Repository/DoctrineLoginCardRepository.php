<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Repository;

use App\Domain\Device\LoginCard;
use App\Domain\Device\LoginCardRepository;
use App\Domain\Family\ChildId;

/**
 * @extends DoctrineRepository<LoginCard>
 */
final readonly class DoctrineLoginCardRepository extends DoctrineRepository implements LoginCardRepository
{
    public function findByChild(ChildId $childId): ?LoginCard
    {
        return $this->findEntity($childId->value);
    }

    public function findByHash(string $hash): ?LoginCard
    {
        $card = $this->createQueryBuilder('card')
            ->where('card.secretHash = :hash OR card.codeHash = :hash')
            ->setParameter('hash', $hash)
            ->getQuery()
            ->getOneOrNullResult();

        return $card instanceof LoginCard ? $card : null;
    }

    public function add(LoginCard $card): void
    {
        $this->entityManager->persist($card);
    }

    public function remove(LoginCard $card): void
    {
        $this->entityManager->remove($card);
    }

    protected function entityClass(): string
    {
        return LoginCard::class;
    }
}
