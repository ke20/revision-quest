<?php

declare(strict_types=1);

namespace App\Application\Query\Grade\GetGradeBook;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Grade\GradeBookOutput;
use App\Application\Service\GradeBookReader;
use App\Domain\Family\ChildRepository;
use App\Domain\Grade\SchoolYear;

/**
 * Les notes d'un enfant sur une année scolaire, pour l'un de ses parents. À tout niveau : avant la 6e, les notes déjà
 * saisies restent lisibles.
 */
final readonly class GetGradeBookHandler implements QueryHandler
{
    public function __construct(
        private ChildRepository $children,
        private GradeBookReader $reader,
    ) {
    }

    public function __invoke(GetGradeBookInput $input): GradeBookOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);

        return $this->reader->read($child->id(), $input->year ?? SchoolYear::current());
    }
}
