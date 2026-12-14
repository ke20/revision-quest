<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\ListClassrooms;

use App\Application\Bus\Output;
use App\Application\Query\Classroom\ClassroomOutput;

final readonly class ClassroomsOutput implements Output
{
    /**
     * @param list<ClassroomOutput> $classrooms de la plus ancienne à la plus récente
     */
    public function __construct(
        public array $classrooms,
    ) {
    }
}
