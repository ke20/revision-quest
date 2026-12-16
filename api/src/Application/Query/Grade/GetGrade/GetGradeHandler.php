<?php

declare(strict_types=1);

namespace App\Application\Query\Grade\GetGrade;

use App\Application\Bus\QueryHandler;
use App\Application\Query\Grade\GradeOutput;
use App\Application\Service\GradeBookReader;
use App\Domain\Family\ChildRepository;
use App\Domain\Grade\Grade;
use App\Domain\Grade\GradeRepository;

/**
 * Une note d'un enfant, avec le numéro de sa période dans son année scolaire.
 */
final readonly class GetGradeHandler implements QueryHandler
{
    public function __construct(
        private ChildRepository $children,
        private GradeRepository $grades,
        private GradeBookReader $reader,
    ) {
    }

    public function __invoke(GetGradeInput $input): GradeOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);
        Grade::assertAvailableFor($child);
        $grade = $this->grades->getForChild($input->gradeId, $child->id());

        return GradeOutput::of($grade, $this->reader->periods($child->id(), $grade->schoolYear()));
    }
}
