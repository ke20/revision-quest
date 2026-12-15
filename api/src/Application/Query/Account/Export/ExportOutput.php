<?php

declare(strict_types=1);

namespace App\Application\Query\Account\Export;

use App\Application\Bus\Output;
use App\Application\Query\Account\GetAccount\AccountOutput;

final readonly class ExportOutput implements Output
{
    /**
     * @param list<ExportedChildOutput> $children enfants suivis
     * @param list<ExportedClassroomOutput> $classrooms classes de l'adulte (enseignant), avec leurs postes, sans leurs élèves
     */
    public function __construct(
        public \DateTimeImmutable $exportedAt,
        public AccountOutput $adult,
        public array $children,
        public array $classrooms,
    ) {
    }
}
