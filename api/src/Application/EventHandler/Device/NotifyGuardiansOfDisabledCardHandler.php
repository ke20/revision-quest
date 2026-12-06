<?php

declare(strict_types=1);

namespace App\Application\EventHandler\Device;

use App\Application\Bus\EventHandler;
use App\Application\Port\LoginCardNotifier;
use App\Domain\Device\Event\LoginCardDisabled;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\ChildRepository;

/**
 * Prévient chaque parent que la carte de connexion de son enfant a été désactivée.
 */
final readonly class NotifyGuardiansOfDisabledCardHandler implements EventHandler
{
    public function __construct(
        private ChildRepository $children,
        private LoginCardNotifier $notifier,
    ) {
    }

    public function __invoke(LoginCardDisabled $event): void
    {
        $child = $this->children->find(ChildId::fromString($event->childId));
        if (!$child instanceof Child) {
            return;
        }
        foreach ($child->guardians() as $guardian) {
            $this->notifier->cardDisabled($guardian->adult()->email(), $child->pseudo());
        }
    }
}
