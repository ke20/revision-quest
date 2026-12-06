<?php

declare(strict_types=1);

namespace App\Infrastructure\Security;

use App\Application\Port\PinHasher;

/**
 * Argon2id (password_hash de PHP), comme un mot de passe. Coût par défaut de PHP ; plus faible en test seulement
 * (services.yaml), pour que les tests restent rapides.
 */
final readonly class NativePinHasher implements PinHasher
{
    /**
     * @param array{memory_cost?: int, time_cost?: int, threads?: int} $options
     */
    public function __construct(
        private array $options = [],
    ) {
    }

    public function hash(string $pin): string
    {
        return password_hash($pin, \PASSWORD_ARGON2ID, $this->options);
    }

    public function verify(string $pinHash, string $pin): bool
    {
        return password_verify($pin, $pinHash);
    }
}
