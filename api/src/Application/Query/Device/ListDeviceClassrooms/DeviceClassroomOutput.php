<?php

declare(strict_types=1);

namespace App\Application\Query\Device\ListDeviceClassrooms;

use App\Application\Bus\Output;
use App\Application\Query\Classroom\ClassroomMemberOutput;

/**
 * Une classe portée par un poste, avec la liste que voient ses élèves pour ouvrir leur partie : le nom choisi par
 * leurs parents, jamais le pseudo.
 */
final readonly class DeviceClassroomOutput implements Output
{
    /**
     * @param list<ClassroomMemberOutput> $pupils par nom
     */
    public function __construct(
        public string $id,
        public string $name,
        public array $pupils,
    ) {
    }
}
