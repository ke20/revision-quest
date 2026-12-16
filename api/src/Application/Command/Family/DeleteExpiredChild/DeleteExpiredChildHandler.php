<?php

declare(strict_types=1);

namespace App\Application\Command\Family\DeleteExpiredChild;

use App\Application\Bus\CommandHandler;
use App\Application\Bus\EventBus;
use App\Domain\Account\Adult;
use App\Domain\Family\Child;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\DeletionRequest;
use App\Domain\Family\Event\ChildDeleted;
use Symfony\Component\Clock\Clock;

/**
 * Supprime l'enfant dont la demande de suppression est échue ; les autres parents que l'auteur de la demande en sont
 * prévenus. L'enfant est verrouillé puis relu : une demande annulée entre-temps le garde.
 */
final readonly class DeleteExpiredChildHandler implements CommandHandler
{
    public function __construct(
        private ChildRepository $children,
        private EventBus $events,
    ) {
    }

    public function __invoke(DeleteExpiredChildInput $input): DeleteExpiredChildOutput
    {
        $child = $this->children->lock($input->childId);
        $request = $child?->pendingDeletion();
        if (!$child instanceof Child || !$request instanceof DeletionRequest || $request->requestedAt > DeletionRequest::dueIfRequestedBefore(Clock::get()->now())) {
            return new DeleteExpiredChildOutput(false);
        }
        $others = array_map(static fn (Adult $adult): string => $adult->id()->value, $child->otherGuardians($request->requestedBy));
        $this->children->remove($child);
        $this->events->publish(new ChildDeleted($child->pseudo()->value, $others));

        return new DeleteExpiredChildOutput(true);
    }
}
