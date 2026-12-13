<?php

declare(strict_types=1);

namespace App\Application\Command\Family\LeaveChild;

use App\Application\Bus\CommandHandler;
use App\Application\Bus\EventBus;
use App\Domain\Family\ChildRepository;
use App\Domain\Family\Event\ChildDeletionCancelled;

/**
 * Un parent se retire lui-même (jamais un autre parent). Le seul parent ne peut pas : il supprime le profil. Sa
 * demande de suppression en cours tombe avec lui : les autres parents en sont prévenus.
 */
final readonly class LeaveChildHandler implements CommandHandler
{
    public function __construct(
        private ChildRepository $children,
        private EventBus $events,
    ) {
    }

    public function __invoke(LeaveChildInput $input): LeaveChildOutput
    {
        $child = $this->children->lockForGuardian($input->childId, $input->adultId);
        $myRequest = true === $child->pendingDeletion()?->requestedBy->equals($input->adultId);
        $child->removeGuardian($input->adultId);
        if ($myRequest) {
            $this->events->publish(new ChildDeletionCancelled($child->id()->value, $input->adultId->value));
        }

        return new LeaveChildOutput();
    }
}
