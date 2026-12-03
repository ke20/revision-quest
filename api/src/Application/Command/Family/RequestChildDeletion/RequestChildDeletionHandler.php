<?php

declare(strict_types=1);

namespace App\Application\Command\Family\RequestChildDeletion;

use App\Application\Bus\CommandHandler;
use App\Application\Port\ChildDeletionNotifier;
use App\Application\Query\Family\PendingDeletionOutput;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\DeletionOutcome;
use App\Domain\Family\DeletionRequest;

/**
 * Seul parent : le profil est supprimé tout de suite. Sinon, les autres parents sont prévenus par e-mail et ont
 * DeletionRequest::DELAY pour s'y opposer ; DeleteExpiredChildren supprime ensuite.
 */
final readonly class RequestChildDeletionHandler implements CommandHandler
{
    public function __construct(
        private ChildRepository $children,
        private ChildDeletionNotifier $notifier,
    ) {
    }

    public function __invoke(RequestChildDeletionInput $input): RequestChildDeletionOutput
    {
        $child = $this->children->getForGuardian($input->childId, $input->adultId);

        $outcome = $child->requestDeletion($input->adultId);
        if (DeletionOutcome::Immediate === $outcome) {
            $this->children->remove($child);

            return new RequestChildDeletionOutput(null);
        }

        $request = $child->pendingDeletion();
        \assert($request instanceof DeletionRequest);
        if (DeletionOutcome::Requested === $outcome) {
            foreach ($child->otherGuardians($input->adultId) as $adult) {
                $this->notifier->notify($adult->email(), $child->pseudo(), $request->deleteAt());
            }
        }

        return new RequestChildDeletionOutput(PendingDeletionOutput::of($request));
    }
}
