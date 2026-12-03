<?php

declare(strict_types=1);

namespace App\Application\Command\Family\CancelChildDeletion;

use App\Application\Bus\CommandHandler;
use App\Domain\Family\ChildRepository;

/**
 * N'importe quel parent annule la suppression en attente (sans demande en cours : rien ne change).
 */
final readonly class CancelChildDeletionHandler implements CommandHandler
{
    public function __construct(
        private ChildRepository $children,
    ) {
    }

    public function __invoke(CancelChildDeletionInput $input): CancelChildDeletionOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);
        $child->cancelDeletion();

        return new CancelChildDeletionOutput();
    }
}
