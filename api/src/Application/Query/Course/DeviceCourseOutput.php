<?php

declare(strict_types=1);

namespace App\Application\Query\Course;

use App\Application\Bus\Output;

/**
 * Un chapitre donné à l'enfant, vu dans le jeu : rien sur les adultes ; son contenu en JSON pour un seul chapitre.
 */
final readonly class DeviceCourseOutput implements Output
{
    public function __construct(
        public string $id,
        public string $path,
        public int $version,
        public \DateTimeImmutable $updatedAt,
        /** Le nom de la classe qui le donne ; null : donné par sa famille. */
        public ?string $classroomName,
        public ?string $content = null,
    ) {
    }
}
