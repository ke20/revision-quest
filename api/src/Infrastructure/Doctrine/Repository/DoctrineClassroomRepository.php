<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Repository;

use App\Domain\Account\AdultId;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomChild;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Classroom\ClassroomRepository;
use App\Domain\Classroom\Exception\ClassroomNotFoundException;
use App\Domain\Classroom\JoinCode;
use App\Domain\Device\DeviceClassroom;
use App\Domain\Device\DeviceId;
use App\Domain\Family\ChildId;
use Doctrine\ORM\Query;
use Doctrine\ORM\QueryBuilder;

/**
 * @extends DoctrineRepository<Classroom>
 */
final readonly class DoctrineClassroomRepository extends DoctrineRepository implements ClassroomRepository
{
    public function getForTeacher(ClassroomId $id, AdultId $adultId): Classroom
    {
        $classroom = $this->withChildren()
            ->where('c.id = :id')
            ->andWhere('c.teacher = :adult')
            ->setParameter('id', $id->value)
            ->setParameter('adult', $adultId->value)
            ->getQuery()
            ->getOneOrNullResult();

        return $classroom instanceof Classroom ? $classroom : throw ClassroomNotFoundException::withId($id);
    }

    public function lockForTeacher(ClassroomId $id, AdultId $adultId): Classroom
    {
        $this->lockRows('id = :id', ['id' => $id->value]);
        $classroom = $this->withChildren()
            ->where('c.id = :id')
            ->andWhere('c.teacher = :adult')
            ->setParameter('id', $id->value)
            ->setParameter('adult', $adultId->value)
            ->getQuery()
            // une classe déjà chargée dans cette requête HTTP serait rendue telle quelle, sans les élèves écrits avant le verrou
            ->setHint(Query::HINT_REFRESH, true)
            ->getOneOrNullResult();

        return $classroom instanceof Classroom ? $classroom : throw ClassroomNotFoundException::withId($id);
    }

    public function lockByJoinCode(JoinCode $joinCode): ?Classroom
    {
        $this->lockRows('join_code = :code', ['code' => $joinCode->value]);
        $classroom = $this->withChildren()
            ->where('c.joinCode = :code')
            ->setParameter('code', $joinCode->value)
            ->getQuery()
            ->setHint(Query::HINT_REFRESH, true)
            ->getOneOrNullResult();

        return $classroom instanceof Classroom ? $classroom : null;
    }

    public function lockForChild(ClassroomId $id, ChildId $childId): Classroom
    {
        $this->lockRows('id = :id', ['id' => $id->value]);
        $classroom = $this->withChildren()
            ->where('c.id = :id')
            ->setParameter('id', $id->value)
            ->getQuery()
            ->setHint(Query::HINT_REFRESH, true)
            ->getOneOrNullResult();
        if (!$classroom instanceof Classroom || !$classroom->member($childId) instanceof ClassroomChild) {
            throw ClassroomNotFoundException::forChild($id, $childId);
        }

        return $classroom;
    }

    public function lockByTeacher(AdultId $adultId): array
    {
        $this->entityManager->getConnection()->executeQuery(
            'SELECT id FROM classroom WHERE teacher_id = :adult ORDER BY id FOR UPDATE',
            ['adult' => $adultId->value],
        );

        /** @var list<Classroom> */
        return $this->withChildren()
            ->where('c.teacher = :adult')
            ->setParameter('adult', $adultId->value)
            ->orderBy('c.id', 'ASC')
            ->getQuery()
            ->setHint(Query::HINT_REFRESH, true)
            ->getResult();
    }

    public function findByJoinCode(JoinCode $joinCode): ?Classroom
    {
        $classroom = $this->withChildren()
            ->where('c.joinCode = :code')
            ->setParameter('code', $joinCode->value)
            ->getQuery()
            ->getOneOrNullResult();

        return $classroom instanceof Classroom ? $classroom : null;
    }

    public function findByTeacher(AdultId $adultId): array
    {
        /** @var list<Classroom> */
        return $this->withChildren()
            ->where('c.teacher = :adult')
            ->setParameter('adult', $adultId->value)
            ->orderBy('c.createdAt', 'ASC')
            ->addOrderBy('c.id', 'ASC')
            ->addOrderBy('m.nameKey', 'ASC')
            ->getQuery()
            ->getResult();
    }

    public function countByTeacher(AdultId $adultId): int
    {
        return (int) $this->createQueryBuilder('c')
            ->select('COUNT(c.id)')
            ->where('c.teacher = :adult')
            ->setParameter('adult', $adultId->value)
            ->getQuery()
            ->getSingleScalarResult();
    }

    public function findMemberships(ChildId ...$childIds): array
    {
        if ([] === $childIds) {
            return [];
        }

        /** @var list<ClassroomChild> */
        return $this->entityManager->createQueryBuilder()
            ->select('m', 'c', 't')
            ->from(ClassroomChild::class, 'm')
            ->join('m.classroom', 'c')
            ->join('c.teacher', 't')
            ->where('m.child IN (:children)')
            ->setParameter('children', array_map(static fn (ChildId $id): string => $id->value, $childIds))
            ->orderBy('m.createdAt', 'ASC')
            ->addOrderBy('c.id', 'ASC')
            ->getQuery()
            ->getResult();
    }

    public function countMemberships(ChildId $childId): int
    {
        return (int) $this->entityManager->createQueryBuilder()
            ->select('COUNT(IDENTITY(m.classroom))')
            ->from(ClassroomChild::class, 'm')
            ->where('m.child = :child')
            ->setParameter('child', $childId->value)
            ->getQuery()
            ->getSingleScalarResult();
    }

    public function findCarriedBy(DeviceId $deviceId): array
    {
        $carried = $this->entityManager->createQueryBuilder()
            ->select('1')
            ->from(DeviceClassroom::class, 'dc')
            ->where('dc.classroom = c')
            ->andWhere('dc.device = :device');

        /** @var list<Classroom> */
        return $this->withChildren()
            ->where($carried->expr()->exists($carried->getDQL()))
            ->setParameter('device', $deviceId->value)
            ->getQuery()
            ->getResult();
    }

    public function add(Classroom $classroom): void
    {
        $this->entityManager->persist($classroom);
    }

    public function remove(Classroom $classroom): void
    {
        $this->entityManager->remove($classroom);
    }

    protected function entityClass(): string
    {
        return Classroom::class;
    }

    /**
     * Les classes avec leur enseignant, leurs élèves et leurs enfants (une requête, pas une par élève).
     */
    private function withChildren(): QueryBuilder
    {
        return $this->createQueryBuilder('c')
            ->addSelect('t', 'm', 'k')
            ->join('c.teacher', 't')
            ->leftJoin('c.children', 'm')
            ->leftJoin('m.child', 'k');
    }

    /**
     * Verrouille les lignes de classe choisies jusqu'à la fin de la transaction.
     *
     * @param array<string, string> $parameters
     */
    private function lockRows(string $condition, array $parameters): void
    {
        $this->entityManager->getConnection()->executeQuery('SELECT id FROM classroom WHERE '.$condition.' FOR UPDATE', $parameters);
    }
}
