<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Grades;

use App\Domain\Grade\GradeSubject;
use App\Domain\Grade\SchoolYear;
use Symfony\Component\HttpFoundation\JsonResponse;

/**
 * L'année, la période et la matière d'une moyenne du bulletin, lues dans l'adresse.
 */
final readonly class ReportAverageTarget
{
    private function __construct(
        public SchoolYear $year,
        public int $period,
        public GradeSubject $subject,
    ) {
    }

    /**
     * La cible, ou la réponse 400 du premier paramètre refusé.
     */
    public static function of(string $year, string $period, string $subject): self|JsonResponse
    {
        $schoolYear = GradeRequest::schoolYear($year);
        if ($schoolYear instanceof JsonResponse) {
            return $schoolYear;
        }
        if (1 !== preg_match('/^[1-3]$/', $period)) {
            return GradeRequest::invalid('period', 'Période attendue : 1, 2 ou 3.');
        }
        $gradeSubject = GradeSubject::tryFrom($subject);
        if (!$gradeSubject instanceof GradeSubject) {
            return GradeRequest::invalid('subject', 'Matière inconnue.');
        }

        return new self($schoolYear, (int) $period, $gradeSubject);
    }
}
