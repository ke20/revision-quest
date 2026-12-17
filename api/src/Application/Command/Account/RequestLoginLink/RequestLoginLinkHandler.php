<?php

declare(strict_types=1);

namespace App\Application\Command\Account\RequestLoginLink;

use App\Application\Bus\CommandHandler;
use App\Application\Bus\EventBus;
use App\Domain\Account\Event\LoginLinkRequested;

/**
 * Demande l'envoi du lien de connexion, que le compte existe ou non (il naît à la première connexion) : la réponse ne
 * révèle jamais quels e-mails ont un compte. Le worker envoie l'e-mail.
 */
final readonly class RequestLoginLinkHandler implements CommandHandler
{
    public function __construct(
        private EventBus $events,
    ) {
    }

    public function __invoke(RequestLoginLinkInput $input): RequestLoginLinkOutput
    {
        $this->events->publish(new LoginLinkRequested($input->email->value, $input->rememberMe));

        return new RequestLoginLinkOutput();
    }
}
