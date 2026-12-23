<?php

declare(strict_types=1);

namespace App\Application\Command\Course\UpdateCourse;

use App\Application\Bus\Output;

final readonly class UpdateCourseOutput implements Output
{
    public function __construct(
        /** Faux si le chapitre a changé depuis la version lue (rien n'est écrit). */
        public bool $written,
    ) {
    }
}
