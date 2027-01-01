<?php

declare(strict_types=1);

namespace App\Domain\Account;

use App\Domain\Account\Exception\AssistantTokenNotFoundException;

interface AssistantTokenRepository
{
    /**
     * Le jeton de cette empreinte, expiré ou non.
     */
    public function findByHash(string $tokenHash): ?AssistantToken;

    /**
     * Un jeton de cet adulte, expiré ou non.
     *
     * @throws AssistantTokenNotFoundException
     */
    public function getForAdult(AssistantTokenId $id, AdultId $adultId): AssistantToken;

    /**
     * Les jetons de cet adulte pas encore expirés à cette date, du plus récent au plus ancien.
     *
     * @return list<AssistantToken>
     */
    public function findActiveByAdult(AdultId $adultId, \DateTimeImmutable $now): array;

    public function add(AssistantToken $token): void;

    public function remove(AssistantToken $token): void;

    /**
     * Supprime les jetons expirés à cette date ; rend leur nombre.
     */
    public function removeExpired(\DateTimeImmutable $now): int;
}
