<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\GetClassroomChildProgress;

use App\Application\Bus\QueryInput;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Family\ChildId;

/**
 * Le suivi d'un élève pour l'enseignant de sa classe.
 *
 * @implements QueryInput<GetClassroomChildProgressOutput>
 */
final readonly class GetClassroomChildProgressInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
        public ClassroomId $classroomId,
        public ChildId $childId,
    ) {
    }
}
