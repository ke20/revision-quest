<?php

declare(strict_types=1);

namespace App\Application\Query\Account\Export;

use App\Application\Bus\Output;
use App\Application\Query\Account\GetAccount\AccountOutput;
use App\Application\Query\Family\ChildOutput;

final readonly class ExportOutput implements Output
{
    /**
     * @param list<ChildOutput> $children enfants suivis (leur sauvegarde et leurs événements : étapes 4c et 4d)
     * @param list<never> $classrooms classes de l'enseignant (étape 8)
     */
    public function __construct(
        public \DateTimeImmutable $exportedAt,
        public AccountOutput $adult,
        public array $children,
        public array $classrooms,
    ) {
    }
}
