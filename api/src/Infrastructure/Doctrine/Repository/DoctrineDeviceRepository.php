<?php

declare(strict_types=1);

namespace App\Infrastructure\Doctrine\Repository;

use App\Domain\Account\AdultId;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Device\Device;
use App\Domain\Device\DeviceChild;
use App\Domain\Device\DeviceClassroom;
use App\Domain\Device\DeviceId;
use App\Domain\Device\DeviceRepository;
use App\Domain\Device\Exception\DeviceNotFoundException;
use App\Domain\Device\Exception\UnknownDeviceException;
use App\Domain\Family\ChildId;
use App\Domain\Family\Guardian;

/**
 * @extends DoctrineRepository<Device>
 */
final readonly class DoctrineDeviceRepository extends DoctrineRepository implements DeviceRepository
{
    public function getForGuardian(DeviceId $id, AdultId $adultId): Device
    {
        $mine = $this->entityManager->createQueryBuilder()
            ->select('1')
            ->from(DeviceChild::class, 'link')
            ->join(Guardian::class, 'g', 'WITH', 'g.child = link.child')
            ->where('link.device = d')
            ->andWhere('g.adult = :adult');

        $device = $this->createQueryBuilder('d')
            ->where('d.id = :id')
            ->andWhere($mine->expr()->exists($mine->getDQL()))
            ->setParameter('id', $id->value)
            ->setParameter('adult', $adultId->value)
            ->getQuery()
            ->getOneOrNullResult();

        return $device instanceof Device ? $device : throw DeviceNotFoundException::withId($id);
    }

    /**
     * Chargé avec ses liens, ses enfants et leurs parents, en une requête (pas une par enfant : un poste de classe en
     * porte une trentaine).
     */
    public function findByKeyHash(string $keyHash): ?Device
    {
        $device = $this->createQueryBuilder('d')
            ->addSelect('link', 'c', 'g')
            ->leftJoin('d.links', 'link')
            ->leftJoin('link.child', 'c')
            ->leftJoin('c.guardians', 'g')
            ->where('d.keyHash = :keyHash')
            ->setParameter('keyHash', $keyHash)
            ->getQuery()
            ->getOneOrNullResult();

        return $device instanceof Device ? $device : null;
    }

    public function getByKeyHash(string $keyHash): Device
    {
        return $this->findByKeyHash($keyHash) ?? throw UnknownDeviceException::create();
    }

    public function findByChild(ChildId $childId): array
    {
        /** @var list<Device> */
        return $this->createQueryBuilder('d')
            ->join('d.links', 'link')
            ->where('link.child = :child')
            ->setParameter('child', $childId->value)
            ->orderBy('d.createdAt', 'ASC')
            ->addOrderBy('d.id', 'ASC')
            ->getQuery()
            ->getResult();
    }

    public function findCarrying(DeviceId $id, ClassroomId $classroomId): ?Device
    {
        $carried = $this->entityManager->createQueryBuilder()
            ->select('1')
            ->from(DeviceClassroom::class, 'dc')
            ->where('dc.device = d')
            ->andWhere('dc.classroom = :classroom');

        $device = $this->createQueryBuilder('d')
            ->where('d.id = :id')
            ->andWhere($carried->expr()->exists($carried->getDQL()))
            ->setParameter('id', $id->value)
            ->setParameter('classroom', $classroomId->value)
            ->getQuery()
            ->getOneOrNullResult();

        return $device instanceof Device ? $device : null;
    }

    public function findClassroomLinks(ClassroomId $classroomId): array
    {
        /** @var list<DeviceClassroom> */
        return $this->entityManager->createQueryBuilder()
            ->select('dc', 'd')
            ->from(DeviceClassroom::class, 'dc')
            ->join('dc.device', 'd')
            ->where('dc.classroom = :classroom')
            ->setParameter('classroom', $classroomId->value)
            ->orderBy('dc.createdAt', 'ASC')
            ->addOrderBy('d.id', 'ASC')
            ->getQuery()
            ->getResult();
    }

    public function findLinkedThroughClassroom(ClassroomId $classroomId, ChildId $childId): array
    {
        $linked = $this->entityManager->createQueryBuilder()
            ->select('1')
            ->from(DeviceChild::class, 'link')
            ->where('link.device = d')
            ->andWhere('link.child = :child')
            ->andWhere('link.classroom = :classroom');

        /** @var list<Device> */
        return $this->createQueryBuilder('d')
            ->where($linked->expr()->exists($linked->getDQL()))
            ->setParameter('child', $childId->value)
            ->setParameter('classroom', $classroomId->value)
            ->getQuery()
            ->getResult();
    }

    public function add(Device $device): void
    {
        $this->entityManager->persist($device);
    }

    public function remove(Device $device): void
    {
        $this->entityManager->remove($device);
    }

    public function removeUnusedSharedLinks(\DateTimeImmutable $unusedSince): int
    {
        return (int) $this->entityManager->getConnection()->executeStatement(
            'DELETE FROM device_child l USING device d WHERE l.device_id = d.id AND d.shared AND l.classroom_id IS NULL AND l.last_used_at < :since',
            ['since' => $unusedSince],
            ['since' => 'datetime_immutable'],
        );
    }

    public function removeEmpty(\DateTimeImmutable $untouchedSince): int
    {
        return (int) $this->entityManager->getConnection()->executeStatement(
            'DELETE FROM device d WHERE d.updated_at < :since'
            .' AND NOT EXISTS (SELECT 1 FROM device_child l WHERE l.device_id = d.id)'
            .' AND NOT EXISTS (SELECT 1 FROM device_classroom c WHERE c.device_id = d.id)',
            ['since' => $untouchedSince],
            ['since' => 'datetime_immutable'],
        );
    }

    protected function entityClass(): string
    {
        return Device::class;
    }
}
