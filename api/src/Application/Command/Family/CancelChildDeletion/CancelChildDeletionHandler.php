<?php

declare(strict_types=1);

namespace App\Application\Command\Family\CancelChildDeletion;

use App\Application\Bus\CommandHandler;
use App\Application\Bus\EventBus;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\DeletionRequest;
use App\Domain\Family\Event\ChildDeletionCancelled;

/**
 * N'importe quel parent annule la suppression en attente ; les autres parents en sont prévenus. Sans demande en cours,
 * rien ne change.
 */
final readonly class CancelChildDeletionHandler implements CommandHandler
{
    public function __construct(
        private ChildRepository $children,
        private EventBus $events,
    ) {
    }

    public function __invoke(CancelChildDeletionInput $input): CancelChildDeletionOutput
    {
        $child = $this->children->lockForGuardian($input->childId, $input->adultId);
        if ($child->pendingDeletion() instanceof DeletionRequest) {
            $child->cancelDeletion();
            $this->events->publish(new ChildDeletionCancelled($child->id()->value, $input->adultId->value));
        }

        return new CancelChildDeletionOutput();
    }
}
