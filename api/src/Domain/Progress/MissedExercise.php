<?php

declare(strict_types=1);

namespace App\Domain\Progress;

/**
 * Un exercice raté par des élèves d'une classe sur une période : combien d'élèves, combien d'erreurs.
 */
final readonly class MissedExercise
{
    public function __construct(
        public string $pack,
        public string $exercise,
        public int $children,
        public int $mistakes,
    ) {
    }
}
