<?php

declare(strict_types=1);

namespace App\Application\Command\Family\DeleteExpiredChild;

use App\Application\Bus\CommandInput;
use App\Domain\Family\ChildId;

/**
 * Supprime un enfant si sa demande de suppression a dépassé le délai d'opposition (revérifié, l'enfant verrouillé).
 *
 * @implements CommandInput<DeleteExpiredChildOutput>
 */
final readonly class DeleteExpiredChildInput implements CommandInput
{
    public function __construct(
        public ChildId $childId,
    ) {
    }
}
