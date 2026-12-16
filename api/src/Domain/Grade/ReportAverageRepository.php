<?php

declare(strict_types=1);

namespace App\Domain\Grade;

use App\Domain\Family\ChildId;

interface ReportAverageRepository
{
    public function find(ChildId $childId, SchoolYear $year, int $period, GradeSubject $subject): ?ReportAverage;

    /**
     * @return list<ReportAverage> les moyennes du bulletin de l'enfant dans cette année scolaire
     */
    public function findByChildAndYear(ChildId $childId, SchoolYear $year): array;

    /**
     * @return list<int> les années scolaires où l'enfant a des moyennes du bulletin
     */
    public function yearsOf(ChildId $childId): array;

    public function add(ReportAverage $average): void;

    public function remove(ReportAverage $average): void;
}
