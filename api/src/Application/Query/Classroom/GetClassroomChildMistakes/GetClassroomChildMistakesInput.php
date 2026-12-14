<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\GetClassroomChildMistakes;

use App\Application\Bus\QueryInput;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Family\ChildId;

/**
 * Les erreurs d'un élève dans un chapitre sur les $days derniers jours (null : depuis son rattachement), par pages
 * ($before : celles d'avant cette date), pour l'enseignant de sa classe.
 *
 * @implements QueryInput<GetClassroomChildMistakesOutput>
 */
final readonly class GetClassroomChildMistakesInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
        public ClassroomId $classroomId,
        public ChildId $childId,
        public string $pack,
        public ?int $days = null,
        public ?\DateTimeImmutable $before = null,
    ) {
    }
}
