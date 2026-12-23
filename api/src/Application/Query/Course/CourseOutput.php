<?php

declare(strict_types=1);

namespace App\Application\Query\Course;

use App\Application\Bus\Output;

/**
 * Un chapitre vu par un adulte, avec les destinataires qu'il voit ; son contenu en JSON pour un seul chapitre.
 */
final readonly class CourseOutput implements Output
{
    /**
     * @param list<CourseRecipientOutput> $children
     * @param list<CourseRecipientOutput> $classrooms
     */
    public function __construct(
        public string $id,
        public string $path,
        public string $level,
        public string $subject,
        public string $title,
        public string $icon,
        public int $version,
        public \DateTimeImmutable $createdAt,
        public \DateTimeImmutable $updatedAt,
        /** L'adresse de l'auteur, masquée (Email::hint()) ; null si son compte est supprimé. */
        public ?string $authorHint,
        public bool $editable,
        public array $children,
        public array $classrooms,
        public ?string $content = null,
    ) {
    }
}
