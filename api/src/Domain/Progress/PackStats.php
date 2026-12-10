<?php

declare(strict_types=1);

namespace App\Domain\Progress;

/**
 * Ce que les événements d'un chapitre disent sur une période : erreurs, exercices ratés au moins deux fois, exercices
 * répondus et justes du premier coup (sessions qui les comptent), temps de jeu.
 */
final readonly class PackStats
{
    public function __construct(
        public string $pack,
        public int $mistakes = 0,
        public int $repeatedExercises = 0,
        public int $answered = 0,
        public int $correct = 0,
        public int $seconds = 0,
    ) {
    }
}
