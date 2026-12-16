<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Repository;

use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;
use App\Domain\Family\Invitation;
use App\Domain\Family\InvitationId;
use App\Domain\Family\InvitationRepository;
use App\Domain\Shared\Email;
use Doctrine\ORM\QueryBuilder;
use Symfony\Component\Clock\Clock;

/**
 * @extends DoctrineRepository<Invitation>
 */
final readonly class DoctrineInvitationRepository extends DoctrineRepository implements InvitationRepository
{
    public function find(InvitationId $id): ?Invitation
    {
        return $this->findEntity($id->value);
    }

    public function findForChild(ChildId $childId, Email $email): ?Invitation
    {
        return $this->repository()->findOneBy(['child' => $childId->value, 'email' => $email]);
    }

    public function findSentForChild(ChildId $childId, AdultId $adultId): array
    {
        return $this->repository()->findBy(['child' => $childId->value, 'invitedBy' => $adultId->value]);
    }

    public function findPendingForChild(ChildId $childId): array
    {
        /** @var list<Invitation> */
        return $this->pending()
            ->andWhere('i.child = :child')
            ->setParameter('child', $childId->value)
            ->getQuery()
            ->getResult();
    }

    public function findPendingForEmail(Email $email): array
    {
        /** @var list<Invitation> */
        return $this->pending()
            ->andWhere('i.email = :email')
            ->setParameter('email', $email, 'email')
            ->getQuery()
            ->getResult();
    }

    /**
     * Les invitations pas échues, avec leur enfant et le parent qui a invité (une requête, pas une par invitation).
     */
    private function pending(): QueryBuilder
    {
        return $this->createQueryBuilder('i')
            ->addSelect('c', 'a')
            ->join('i.child', 'c')
            ->join('i.invitedBy', 'a')
            ->where('i.expiresAt > :now')
            ->setParameter('now', Clock::get()->now())
            ->orderBy('i.createdAt', 'ASC')
            ->addOrderBy('i.id', 'ASC');
    }

    public function add(Invitation $invitation): void
    {
        $this->entityManager->persist($invitation);
    }

    public function remove(Invitation $invitation): void
    {
        $this->entityManager->remove($invitation);
    }

    public function removeExpired(\DateTimeImmutable $now): int
    {
        return (int) $this->entityManager->getConnection()->executeStatement('DELETE FROM invitation WHERE expires_at <= :now', ['now' => $now], ['now' => 'datetime_immutable']);
    }

    protected function entityClass(): string
    {
        return Invitation::class;
    }
}
