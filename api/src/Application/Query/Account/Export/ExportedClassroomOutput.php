<?php

declare(strict_types=1);

namespace App\Application\Query\Account\Export;

use App\Application\Bus\Output;
use App\Application\Query\Classroom\ClassroomOutput;
use App\Application\Query\Classroom\ListClassroomPosts\ClassroomPostOutput;

/**
 * Une classe de l'adulte (enseignant) dans l'export, avec les postes préparés pour elle, sans ses élèves.
 */
final readonly class ExportedClassroomOutput implements Output
{
    /**
     * @param list<ClassroomPostOutput> $posts
     */
    public function __construct(
        public ClassroomOutput $classroom,
        public array $posts,
    ) {
    }
}
