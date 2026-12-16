<?php

declare(strict_types=1);

namespace App\Domain\Device;

interface PairingCodeRepository
{
    /**
     * Le code de cette empreinte, expiré ou non.
     */
    public function findByHash(string $codeHash): ?PairingCode;

    public function add(PairingCode $code): void;

    public function remove(PairingCode $code): void;

    /**
     * Supprime les codes de liaison échus ; rend leur nombre.
     */
    public function removeExpired(\DateTimeImmutable $now): int;
}
