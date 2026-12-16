<?php

declare(strict_types=1);

namespace App\Domain\Grade;

use App\Domain\Family\ChildId;
use App\Domain\Grade\Exception\GradeNotFoundException;

interface GradeRepository
{
    /**
     * La note, seulement si c'est une note de cet enfant.
     *
     * @throws GradeNotFoundException
     */
    public function getForChild(GradeId $id, ChildId $childId): Grade;

    /**
     * @return list<Grade> les notes de l'enfant dans cette année scolaire, de la plus ancienne à la plus récente
     */
    public function findByChildAndYear(ChildId $childId, SchoolYear $year): array;

    public function countByChildAndYear(ChildId $childId, SchoolYear $year): int;

    /**
     * @return list<int> les années scolaires où l'enfant a des notes
     */
    public function yearsOf(ChildId $childId): array;

    public function add(Grade $grade): void;

    public function remove(Grade $grade): void;
}
