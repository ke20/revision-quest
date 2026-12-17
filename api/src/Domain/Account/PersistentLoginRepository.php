<?php

declare(strict_types=1);

namespace App\Domain\Account;

interface PersistentLoginRepository
{
    public function findBySeriesHash(string $seriesHash): ?PersistentLogin;

    public function add(PersistentLogin $login): void;

    public function remove(PersistentLogin $login): void;

    /**
     * Supprime les connexions gardées sans reconnexion depuis cette date ; rend leur nombre.
     */
    public function removeUnusedSince(\DateTimeImmutable $date): int;
}
