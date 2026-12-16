<?php

declare(strict_types=1);

namespace App\Application\Command\Grade\AddGrade;

use App\Application\Bus\CommandHandler;
use App\Domain\Family\ChildRepository;
use App\Domain\Grade\Exception\TooManyGradesException;
use App\Domain\Grade\Grade;
use App\Domain\Grade\GradeRepository;
use App\Domain\Grade\SchoolYear;

/**
 * Un parent ajoute la note d'un devoir : enfant en 6e ou après, Grade::MAX_PER_YEAR notes au plus par année scolaire.
 */
final readonly class AddGradeHandler implements CommandHandler
{
    public function __construct(
        private ChildRepository $children,
        private GradeRepository $grades,
    ) {
    }

    public function __invoke(AddGradeInput $input): AddGradeOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);
        $grade = Grade::record($child, $input->subject, $input->day, $input->mark, $input->label);
        $year = SchoolYear::containing($input->day);
        if ($this->grades->countByChildAndYear($child->id(), $year) >= Grade::MAX_PER_YEAR) {
            throw TooManyGradesException::in($child->id(), $year);
        }
        $this->grades->add($grade);

        return new AddGradeOutput($grade->id());
    }
}
