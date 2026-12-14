<?php

declare(strict_types=1);

namespace App\Application\Query\Classroom\PreviewClassroom;

use App\Application\Bus\Output;

/**
 * Ce qu'un parent voit d'une classe avant d'y rattacher son enfant.
 */
final readonly class ClassroomPreviewOutput implements Output
{
    /**
     * @param list<string>|null $subjects null : toutes les matières
     */
    public function __construct(
        public string $name,
        public ?array $subjects,
        public string $teacherHint,
        public bool $full,
    ) {
    }
}
