<?php

declare(strict_types=1);

namespace App\Application\EventHandler\Account;

use App\Application\Bus\EventHandler;
use App\Application\Port\InactiveAccountNotifier;
use App\Domain\Account\Adult;
use App\Domain\Account\AdultId;
use App\Domain\Account\AdultRepository;
use App\Domain\Account\Event\InactiveAccountWarned;
use App\Domain\Account\Role;

/**
 * Envoie l'avertissement, sauf si l'adulte s'est connecté depuis (avertissements remis à zéro) ou a supprimé son
 * compte.
 */
final readonly class NotifyInactiveAccountHandler implements EventHandler
{
    public function __construct(
        private AdultRepository $adults,
        private InactiveAccountNotifier $notifier,
    ) {
    }

    public function __invoke(InactiveAccountWarned $event): void
    {
        $adult = $this->adults->find(AdultId::fromString($event->adultId));
        if (!$adult instanceof Adult || 0 === $adult->deletionWarnings()) {
            return;
        }
        $this->notifier->deletionPlanned($adult->email(), new \DateTimeImmutable($event->deletionAt), $event->last, Role::Teacher === $adult->role());
    }
}
