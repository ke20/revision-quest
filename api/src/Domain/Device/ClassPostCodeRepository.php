<?php

declare(strict_types=1);

namespace App\Domain\Device;

interface ClassPostCodeRepository
{
    /**
     * Le code de cette empreinte, expiré ou non.
     */
    public function findByHash(string $codeHash): ?ClassPostCode;

    public function add(ClassPostCode $code): void;

    public function remove(ClassPostCode $code): void;

    /**
     * Supprime les codes de poste de classe échus ; rend leur nombre.
     */
    public function removeExpired(\DateTimeImmutable $now): int;
}
