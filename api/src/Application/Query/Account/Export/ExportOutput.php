<?php

declare(strict_types=1);

namespace App\Application\Query\Account\Export;

use App\Application\Bus\Output;
use App\Application\Query\Account\AssistantTokenOutput;
use App\Application\Query\Account\GetAccount\AccountOutput;
use App\Application\Query\Course\CourseOutput;

final readonly class ExportOutput implements Output
{
    /**
     * @param list<ExportedChildOutput> $children enfants suivis
     * @param list<ExportedClassroomOutput> $classrooms classes de l'adulte (enseignant), avec leurs postes, sans leurs élèves
     * @param list<CourseOutput> $courses chapitres que l'adulte a écrits, avec leur contenu
     * @param list<AssistantTokenOutput> $assistantTokens jetons d'assistant en cours, sans leur secret
     */
    public function __construct(
        public \DateTimeImmutable $exportedAt,
        public AccountOutput $adult,
        public array $children,
        public array $classrooms,
        public array $courses,
        public array $assistantTokens,
    ) {
    }
}
