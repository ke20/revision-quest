<?php

declare(strict_types=1);

namespace App\Application\EventHandler\Account;

use App\Application\Bus\EventHandler;
use App\Application\Port\LoginLinkSender;
use App\Domain\Account\Event\LoginLinkRequested;
use App\Domain\Shared\Email;

/**
 * Envoie le lien de connexion demandé.
 */
final readonly class SendLoginLinkHandler implements EventHandler
{
    public function __construct(
        private LoginLinkSender $sender,
    ) {
    }

    public function __invoke(LoginLinkRequested $event): void
    {
        $this->sender->send(Email::fromString($event->email), $event->rememberMe);
    }
}
