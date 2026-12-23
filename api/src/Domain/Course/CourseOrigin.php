<?php

declare(strict_types=1);

namespace App\Domain\Course;

/**
 * Qui donne le chapitre : la famille (écrit par un parent, modifiable par les parents de ses destinataires) ou une
 * classe (écrit par l'enseignant, modifiable par lui seul). Fixé à la création, gardé si le compte de l'auteur est
 * supprimé.
 */
enum CourseOrigin: string
{
    /** Longueur de la colonne. */
    public const int MAX_LENGTH = 10;

    case Family = 'family';
    case Classroom = 'classroom';
}
