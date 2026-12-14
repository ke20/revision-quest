<?php

declare(strict_types=1);

namespace App\Domain\Classroom;

use App\Domain\Account\AdultId;
use App\Domain\Classroom\Exception\ClassroomNotFoundException;
use App\Domain\Device\DeviceId;
use App\Domain\Family\ChildId;

interface ClassroomRepository
{
    /**
     * La classe, seulement si cet adulte en est l'enseignant (sinon elle est invisible pour lui).
     *
     * @throws ClassroomNotFoundException inconnue ou invisible
     */
    public function getForTeacher(ClassroomId $id, AdultId $adultId): Classroom;

    /**
     * Comme getForTeacher(), avec la ligne de la classe verrouillée jusqu'à la fin de la transaction, et relue après
     * le verrou : les changements de ses élèves passent l'un après l'autre (plafond, nom unique).
     *
     * @throws ClassroomNotFoundException inconnue ou invisible
     */
    public function lockForTeacher(ClassroomId $id, AdultId $adultId): Classroom;

    /**
     * La classe de ce code, verrouillée comme par lockForTeacher(). Toujours après le verrou de l'enfant
     * (ChildRepository::lockForGuardian()), jamais avant : deux commandes ne s'attendent pas l'une l'autre.
     */
    public function lockByJoinCode(JoinCode $joinCode): ?Classroom;

    /**
     * La classe, verrouillée comme par lockForTeacher(), seulement si cet enfant y est rattaché. Après le verrou de
     * l'enfant, comme lockByJoinCode().
     *
     * @throws ClassroomNotFoundException inconnue, ou l'enfant n'y est pas
     */
    public function lockForChild(ClassroomId $id, ChildId $childId): Classroom;

    /**
     * Les classes de cet enseignant, verrouillées par id croissant et relues après le verrou.
     *
     * @return list<Classroom>
     */
    public function lockByTeacher(AdultId $adultId): array;

    public function findByJoinCode(JoinCode $joinCode): ?Classroom;

    /**
     * @return list<Classroom> les classes de cet enseignant, de la plus ancienne à la plus récente
     */
    public function findByTeacher(AdultId $adultId): array;

    public function countByTeacher(AdultId $adultId): int;

    /**
     * Les rattachements de ces enfants, avec leur classe et son enseignant.
     *
     * @return list<ClassroomChild> du plus ancien au plus récent
     */
    public function findMemberships(ChildId ...$childIds): array;

    public function countMemberships(ChildId $childId): int;

    /**
     * Les classes que porte ce poste, avec leurs élèves et leurs enfants.
     *
     * @return list<Classroom>
     */
    public function findCarriedBy(DeviceId $deviceId): array;

    public function add(Classroom $classroom): void;

    public function remove(Classroom $classroom): void;
}
