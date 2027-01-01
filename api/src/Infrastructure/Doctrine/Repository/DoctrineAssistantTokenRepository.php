<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Repository;

use App\Domain\Account\AdultId;
use App\Domain\Account\AssistantToken;
use App\Domain\Account\AssistantTokenId;
use App\Domain\Account\AssistantTokenRepository;
use App\Domain\Account\Exception\AssistantTokenNotFoundException;

/**
 * @extends DoctrineRepository<AssistantToken>
 */
final readonly class DoctrineAssistantTokenRepository extends DoctrineRepository implements AssistantTokenRepository
{
    public function findByHash(string $tokenHash): ?AssistantToken
    {
        return $this->repository()->findOneBy(['tokenHash' => $tokenHash]);
    }

    public function getForAdult(AssistantTokenId $id, AdultId $adultId): AssistantToken
    {
        $token = $this->createQueryBuilder('t')
            ->where('t.id = :id')
            ->andWhere('t.adult = :adult')
            ->setParameter('id', $id->value)
            ->setParameter('adult', $adultId->value)
            ->getQuery()
            ->getOneOrNullResult();

        return $token instanceof AssistantToken ? $token : throw AssistantTokenNotFoundException::withId($id);
    }

    public function findActiveByAdult(AdultId $adultId, \DateTimeImmutable $now): array
    {
        /** @var list<AssistantToken> */
        return $this->createQueryBuilder('t')
            ->where('t.adult = :adult')
            ->andWhere('t.expiresAt > :now')
            ->setParameter('adult', $adultId->value)
            ->setParameter('now', $now, 'datetime_immutable')
            ->orderBy('t.createdAt', 'DESC')
            ->addOrderBy('t.id', 'DESC')
            ->getQuery()
            ->getResult();
    }

    public function add(AssistantToken $token): void
    {
        $this->entityManager->persist($token);
    }

    public function remove(AssistantToken $token): void
    {
        $this->entityManager->remove($token);
    }

    public function removeExpired(\DateTimeImmutable $now): int
    {
        return (int) $this->entityManager->getConnection()->executeStatement('DELETE FROM assistant_token WHERE expires_at <= :now', ['now' => $now], ['now' => 'datetime_immutable']);
    }

    protected function entityClass(): string
    {
        return AssistantToken::class;
    }
}
