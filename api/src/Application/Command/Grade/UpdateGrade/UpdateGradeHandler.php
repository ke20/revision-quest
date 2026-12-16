<?php

declare(strict_types=1);

namespace App\Application\Command\Grade\UpdateGrade;

use App\Application\Bus\CommandHandler;
use App\Domain\Family\ChildRepository;
use App\Domain\Grade\Day;
use App\Domain\Grade\Exception\TooManyGradesException;
use App\Domain\Grade\Grade;
use App\Domain\Grade\GradeRepository;
use App\Domain\Grade\Mark;
use App\Domain\Grade\SchoolYear;

/**
 * Un parent corrige une note. Les champs donnés sont vérifiés avec ceux qui restent (une note toujours sous son
 * barème) ; un jour dans une autre année scolaire y déplace la note, dans la limite de Grade::MAX_PER_YEAR.
 */
final readonly class UpdateGradeHandler implements CommandHandler
{
    public function __construct(
        private ChildRepository $children,
        private GradeRepository $grades,
    ) {
    }

    public function __invoke(UpdateGradeInput $input): UpdateGradeOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);
        Grade::assertAvailableFor($child);
        $grade = $this->grades->getForChild($input->gradeId, $child->id());
        $current = $grade->mark();
        $mark = Mark::of(
            $input->value ?? $current->value,
            $input->outOf ?? $current->outOf,
            $input->coefficient ?? $current->coefficient,
            $input->changeClassAverage ? $input->classAverage : $current->classAverage,
        );
        if ($input->day instanceof Day && !SchoolYear::containing($input->day)->equals($grade->schoolYear())) {
            $year = SchoolYear::containing($input->day);
            if ($this->grades->countByChildAndYear($child->id(), $year) >= Grade::MAX_PER_YEAR) {
                throw TooManyGradesException::in($child->id(), $year);
            }
        }
        $grade->correct(
            $input->subject ?? $grade->subject(),
            $input->day,
            $mark,
            $input->changeLabel ? $input->label : $grade->label(),
        );

        return new UpdateGradeOutput();
    }
}
