<?php

declare(strict_types=1);

namespace App\Domain\Progress;

use App\Domain\Family\ChildId;

interface WorldProgressRepository
{
    /**
     * @return list<WorldProgress> du résultat amélioré le plus récemment au plus ancien
     */
    public function findByChild(ChildId $childId): array;

    public function add(WorldProgress $progress): void;
}
