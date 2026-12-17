<?php

declare(strict_types=1);

namespace App\Infrastructure\Security;

use App\Application\Bus\CommandBus;
use App\Application\Command\Account\RecordLogin\RecordLoginInput;
use App\Domain\Shared\Email;
use Symfony\Component\EventDispatcher\Attribute\AsEventListener;
use Symfony\Component\Security\Http\Authenticator\Debug\TraceableAuthenticator;
use Symfony\Component\Security\Http\Authenticator\LoginLinkAuthenticator;
use Symfony\Component\Security\Http\Event\LoginSuccessEvent;

/**
 * Lien de connexion accepté : crée le compte (première fois) ou note la connexion, ce qui rend le lien inutilisable.
 * Une reconnexion par le cookie rq_remember n'est pas une connexion (RenewPersistentLogin note la visite).
 */
#[AsEventListener]
final readonly class RecordLoginListener
{
    public function __construct(
        private CommandBus $commandBus,
    ) {
    }

    public function __invoke(LoginSuccessEvent $event): void
    {
        $authenticator = $event->getAuthenticator();
        if ($authenticator instanceof TraceableAuthenticator) {
            $authenticator = $authenticator->getAuthenticator();
        }
        if (!$authenticator instanceof LoginLinkAuthenticator) {
            return;
        }

        $this->commandBus->dispatch(new RecordLoginInput(Email::fromString($event->getUser()->getUserIdentifier())));
    }
}
