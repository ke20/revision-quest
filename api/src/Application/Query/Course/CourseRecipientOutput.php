<?php

declare(strict_types=1);

namespace App\Application\Query\Course;

/**
 * Un destinataire d'un chapitre : un enfant (son pseudo pour un parent, son nom dans la classe pour un enseignant) ou
 * une classe (son nom).
 */
final readonly class CourseRecipientOutput
{
    public function __construct(
        public string $id,
        public string $name,
    ) {
    }
}
