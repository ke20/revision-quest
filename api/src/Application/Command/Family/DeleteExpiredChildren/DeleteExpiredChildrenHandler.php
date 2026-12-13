<?php

declare(strict_types=1);

namespace App\Application\Command\Family\DeleteExpiredChildren;

use App\Application\Bus\CommandHandler;
use App\Application\Bus\EventBus;
use App\Domain\Account\Adult;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\DeletionRequest;
use App\Domain\Family\Event\ChildDeleted;
use Symfony\Component\Clock\Clock;

/**
 * Supprime les enfants dont la demande de suppression est échue ; les autres parents que l'auteur de la demande en
 * sont prévenus.
 */
final readonly class DeleteExpiredChildrenHandler implements CommandHandler
{
    public function __construct(
        private ChildRepository $children,
        private EventBus $events,
    ) {
    }

    public function __invoke(DeleteExpiredChildrenInput $input): DeleteExpiredChildrenOutput
    {
        $children = $this->children->findDeletionsRequestedBefore(DeletionRequest::dueIfRequestedBefore(Clock::get()->now()));
        foreach ($children as $child) {
            $request = $child->pendingDeletion();
            \assert($request instanceof DeletionRequest);
            $others = array_map(static fn (Adult $adult): string => $adult->id()->value, $child->otherGuardians($request->requestedBy));
            $this->children->remove($child);
            $this->events->publish(new ChildDeleted($child->pseudo()->value, $others));
        }

        return new DeleteExpiredChildrenOutput(\count($children));
    }
}
