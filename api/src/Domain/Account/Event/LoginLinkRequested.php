<?php

declare(strict_types=1);

namespace App\Domain\Account\Event;

use App\Domain\Shared\DomainEvent;

/**
 * Un lien de connexion a été demandé pour cette adresse, qu'elle ait un compte ou non. Le lien se crée à l'envoi : il
 * n'est jamais gardé dans la file des messages.
 */
final readonly class LoginLinkRequested implements DomainEvent
{
    public function __construct(
        public string $email,
        /** « Rester connecté 30 jours » ; false quand le message lu dans la file ne porte pas ce champ. */
        public bool $rememberMe = false,
    ) {
    }
}
