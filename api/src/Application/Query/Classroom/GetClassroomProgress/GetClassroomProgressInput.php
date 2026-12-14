<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\GetClassroomProgress;

use App\Application\Bus\QueryInput;
use App\Domain\Account\AdultId;
use App\Domain\Classroom\ClassroomId;

/**
 * Le suivi d'une classe pour son enseignant, sur les $days derniers jours (null : depuis le rattachement de chaque
 * élève).
 *
 * @implements QueryInput<GetClassroomProgressOutput>
 */
final readonly class GetClassroomProgressInput implements QueryInput
{
    public function __construct(
        public AdultId $adultId,
        public ClassroomId $classroomId,
        public ?int $days = null,
    ) {
    }
}
