<?php

declare(strict_types=1);

namespace App\Application\Port;

/**
 * L'empreinte d'un secret (clé d'appareil, code de liaison, carte de connexion) : la seule forme gardée en base. Même
 * secret, même empreinte, pour le retrouver ; une fuite de la base ne permet pas de retrouver les secrets.
 */
interface SecretHasher
{
    /**
     * @return string 64 caractères hexadécimaux
     */
    public function hash(string $secret): string;
}
