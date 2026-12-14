<?php

declare(strict_types=1);

namespace App\Application\Command\Device\PrepareClassPost;

use App\Application\Bus\Output;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Device\DeviceId;
use App\Domain\Device\DeviceKey;

/**
 * Le poste (nouveau ou déjà connu), sa clé à reposer dans le cookie et la classe ajoutée.
 */
final readonly class PrepareClassPostOutput implements Output
{
    public function __construct(
        public DeviceId $deviceId,
        public DeviceKey $deviceKey,
        public ClassroomId $classroomId,
    ) {
    }
}
