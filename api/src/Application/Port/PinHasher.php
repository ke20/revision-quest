<?php

declare(strict_types=1);

namespace App\Application\Port;

/**
 * L'empreinte du code d'un enfant. Code court choisi par un enfant : empreinte lente et salée (comme un mot de passe),
 * vérifiée sans pouvoir retrouver le code.
 */
interface PinHasher
{
    public function hash(string $pin): string;

    public function verify(string $pinHash, string $pin): bool;
}
