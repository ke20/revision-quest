<?php

declare(strict_types=1);

namespace App\Application\Command\Grade\DeleteGrade;

use App\Application\Bus\CommandHandler;
use App\Domain\Family\ChildRepository;
use App\Domain\Grade\GradeRepository;

/**
 * Un parent supprime une note, à tout niveau : les notes d'un enfant passé avant la 6e restent supprimables.
 */
final readonly class DeleteGradeHandler implements CommandHandler
{
    public function __construct(
        private ChildRepository $children,
        private GradeRepository $grades,
    ) {
    }

    public function __invoke(DeleteGradeInput $input): DeleteGradeOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);
        $this->grades->remove($this->grades->getForChild($input->gradeId, $child->id()));

        return new DeleteGradeOutput();
    }
}
