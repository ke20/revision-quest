<?php

declare(strict_types=1);

namespace App\Application\Command\Family\RequestChildDeletion;

use App\Application\Bus\CommandHandler;
use App\Application\Bus\EventBus;
use App\Application\Query\Family\PendingDeletionOutput;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\DeletionOutcome;
use App\Domain\Family\DeletionRequest;
use App\Domain\Family\Event\ChildDeletionRequested;

/**
 * Seul parent : le profil est supprimé tout de suite. Sinon, les autres parents sont prévenus par e-mail et ont
 * DeletionRequest::DELAY pour s'y opposer ; DeleteExpiredChild supprime ensuite (tâche de nuit).
 */
final readonly class RequestChildDeletionHandler implements CommandHandler
{
    public function __construct(
        private ChildRepository $children,
        private EventBus $events,
    ) {
    }

    public function __invoke(RequestChildDeletionInput $input): RequestChildDeletionOutput
    {
        $child = $this->children->lockForGuardian($input->childId, $input->adultId);

        $outcome = $child->requestDeletion($input->adultId);
        if (DeletionOutcome::Immediate === $outcome) {
            $this->children->remove($child);

            return new RequestChildDeletionOutput(null);
        }

        $request = $child->pendingDeletion();
        \assert($request instanceof DeletionRequest);
        if (DeletionOutcome::Requested === $outcome) {
            $this->events->publish(new ChildDeletionRequested($child->id()->value, $input->adultId->value));
        }

        return new RequestChildDeletionOutput(PendingDeletionOutput::of($request));
    }
}
