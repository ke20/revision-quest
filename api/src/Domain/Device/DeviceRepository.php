<?php

declare(strict_types=1);

namespace App\Domain\Device;

use App\Domain\Account\AdultId;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Device\Exception\DeviceNotFoundException;
use App\Domain\Device\Exception\UnknownDeviceException;
use App\Domain\Family\ChildId;

interface DeviceRepository
{
    /**
     * L'appareil, seulement s'il est relié à au moins un enfant de cet adulte (sinon il est invisible pour lui).
     *
     * @throws DeviceNotFoundException inconnu ou invisible
     */
    public function getForGuardian(DeviceId $id, AdultId $adultId): Device;

    /**
     * L'appareil de cette clé, par son empreinte.
     */
    public function findByKeyHash(string $keyHash): ?Device;

    /**
     * @throws UnknownDeviceException aucun appareil n'a cette clé
     */
    public function getByKeyHash(string $keyHash): Device;

    /**
     * @return list<Device> les appareils reliés à cet enfant, du plus ancien au plus récent
     */
    public function findByChild(ChildId $childId): array;

    /**
     * Le poste, seulement s'il porte cette classe.
     */
    public function findCarrying(DeviceId $id, ClassroomId $classroomId): ?Device;

    /**
     * Les postes qui portent cette classe, avec leur date d'ajout.
     *
     * @return list<DeviceClassroom> du plus anciennement ajouté au plus récent
     */
    public function findClassroomLinks(ClassroomId $classroomId): array;

    /**
     * Les postes où cet enfant est relié par cette classe.
     *
     * @return list<Device>
     */
    public function findLinkedThroughClassroom(ClassroomId $classroomId, ChildId $childId): array;

    public function add(Device $device): void;

    public function remove(Device $device): void;

    /**
     * Retire des postes partagés les enfants reliés par leur carte et inutilisés depuis cette date (un élève relié par
     * sa classe reste) ; rend leur nombre.
     */
    public function removeUnusedSharedLinks(\DateTimeImmutable $unusedSince): int;

    /**
     * Supprime les appareils sans enfant ni classe, inchangés depuis cette date ; rend leur nombre.
     */
    public function removeEmpty(\DateTimeImmutable $untouchedSince): int;
}
