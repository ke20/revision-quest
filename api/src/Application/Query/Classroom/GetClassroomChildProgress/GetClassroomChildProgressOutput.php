<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\GetClassroomChildProgress;

use App\Application\Bus\Output;
use App\Application\Query\Classroom\ClassroomMemberOutput;
use App\Application\Query\Progress\WorldRecordOutput;

final readonly class GetClassroomChildProgressOutput implements Output
{
    /**
     * @param list<string>|null $subjects les matières de la classe (null : toutes)
     * @param list<WorldRecordOutput> $worlds du résultat amélioré le plus récemment au plus ancien
     * @param array<string, int> $playTime secondes par jour, du plus récent au plus ancien
     */
    public function __construct(
        public string $classroomId,
        public ClassroomMemberOutput $member,
        public ?array $subjects,
        public array $worlds,
        public array $playTime,
    ) {
    }
}
