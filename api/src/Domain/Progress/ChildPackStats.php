<?php

declare(strict_types=1);

namespace App\Domain\Progress;

use App\Domain\Family\ChildId;

/**
 * Les chiffres d'un chapitre pour un élève d'une classe, sur une période.
 */
final readonly class ChildPackStats
{
    public function __construct(
        public ChildId $childId,
        public PackStats $stats,
    ) {
    }
}
