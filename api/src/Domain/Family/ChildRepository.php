<?php

declare(strict_types=1);

namespace App\Domain\Family;

use App\Domain\Account\AdultId;
use App\Domain\Family\Exception\ChildNotFoundException;

interface ChildRepository
{
    /**
     * L'enfant, seulement si cet adulte est l'un de ses parents (sinon il est invisible pour lui).
     *
     * @throws ChildNotFoundException inconnu ou invisible
     */
    public function getForGuardian(ChildId $id, AdultId $adultId): Child;

    /**
     * Comme getForGuardian(), avec la ligne de l'enfant verrouillée jusqu'à la fin de la transaction, et relue après le
     * verrou : les commandes qui changent ses parents ou sa suppression passent l'une après l'autre (deux parents qui
     * partent en même temps ne laissent pas l'enfant sans parent).
     *
     * @throws ChildNotFoundException inconnu ou invisible
     */
    public function lockForGuardian(ChildId $id, AdultId $adultId): Child;

    /**
     * L'enfant, verrouillé comme par lockForGuardian(), sans contrôle d'accès : un adulte qui accepte une invitation
     * n'en est pas encore parent.
     */
    public function lock(ChildId $id): ?Child;

    /**
     * Comme findByGuardian(), avec les lignes des enfants verrouillées par id croissant (deux comptes qui ont des enfants
     * en commun, supprimés en même temps, ne se bloquent pas l'un l'autre), et relues après le verrou.
     *
     * @return list<Child>
     */
    public function lockByGuardian(AdultId $adultId): array;

    /**
     * L'enfant, sans contrôle d'accès (traitements internes : événements, tâches planifiées).
     */
    public function find(ChildId $id): ?Child;

    /**
     * @return list<Child> les enfants de cet adulte, du plus ancien au plus récent
     */
    public function findByGuardian(AdultId $adultId): array;

    public function countByGuardian(AdultId $adultId): int;

    /**
     * @return list<Child> les enfants dont la suppression a été demandée au plus tard à cette date
     */
    public function findDeletionsRequestedBefore(\DateTimeImmutable $date): array;

    public function add(Child $child): void;

    public function remove(Child $child): void;

    /**
     * Supprime les enfants sans parent (aucun cas d'usage n'en laisse : filet de sécurité) ; rend leur nombre.
     */
    public function removeWithoutGuardian(): int;
}
