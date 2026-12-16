<?php

declare(strict_types=1);

namespace App\Application\Query\Grade\GetDeviceGradeBook;

use App\Application\Bus\QueryInput;
use App\Application\Query\Grade\GradeBookOutput;
use App\Domain\Device\DeviceKey;
use App\Domain\Family\ChildId;
use App\Domain\Grade\SchoolYear;

/**
 * Ses notes, pour l'enfant dans le jeu. $year null : l'année scolaire en cours.
 *
 * @implements QueryInput<GradeBookOutput>
 */
final readonly class GetDeviceGradeBookInput implements QueryInput
{
    public function __construct(
        public DeviceKey $deviceKey,
        public ChildId $childId,
        public ?SchoolYear $year = null,
    ) {
    }
}
