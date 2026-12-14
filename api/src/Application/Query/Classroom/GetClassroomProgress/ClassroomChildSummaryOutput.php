<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\GetClassroomProgress;

use App\Application\Bus\Output;
use App\Application\Query\Classroom\ClassroomMemberOutput;

/**
 * Un élève de la classe et le dernier jour où il a joué dans ses matières depuis son rattachement (jour à Paris,
 * `2026-12-07` ; null : pas encore).
 */
final readonly class ClassroomChildSummaryOutput implements Output
{
    public function __construct(
        public ClassroomMemberOutput $member,
        public ?string $lastPlayedOn,
    ) {
    }
}
