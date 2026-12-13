<?php

declare(strict_types=1);

namespace App\Application\EventHandler\Family;

use App\Application\Bus\EventHandler;
use App\Application\Port\ChildDeletionNotifier;
use App\Domain\Account\AdultId;
use App\Domain\Account\AdultRepository;
use App\Domain\Account\Exception\AdultNotFoundException;
use App\Domain\Family\Event\ChildDeleted;
use App\Domain\Family\Pseudo;

/**
 * Prévient les parents que l'enfant a été supprimé à l'échéance (un compte supprimé depuis est sauté).
 */
final readonly class NotifyGuardiansOfDeletedChildHandler implements EventHandler
{
    public function __construct(
        private AdultRepository $adults,
        private ChildDeletionNotifier $notifier,
    ) {
    }

    public function __invoke(ChildDeleted $event): void
    {
        foreach ($event->guardians as $id) {
            try {
                $adult = $this->adults->get(AdultId::fromString($id));
            } catch (AdultNotFoundException) {
                continue;
            }
            $this->notifier->childDeleted($adult->email(), Pseudo::fromString($event->pseudo));
        }
    }
}
