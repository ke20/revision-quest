<?php

declare(strict_types=1);

namespace App\Domain\Grade;

use App\Domain\Family\ChildId;

interface GradingYearRepository
{
    public function find(ChildId $childId, SchoolYear $year): ?GradingYear;

    /**
     * @return list<int> les années scolaires dont un parent a réglé les périodes
     */
    public function yearsOf(ChildId $childId): array;

    public function add(GradingYear $year): void;
}
