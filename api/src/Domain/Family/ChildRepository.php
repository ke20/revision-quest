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
}
