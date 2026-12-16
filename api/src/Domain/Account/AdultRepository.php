<?php

declare(strict_types=1);

namespace App\Domain\Account;

use App\Domain\Account\Exception\AdultNotFoundException;
use App\Domain\Shared\Email;

interface AdultRepository
{
    /**
     * @throws AdultNotFoundException
     */
    public function get(AdultId $id): Adult;

    public function find(AdultId $id): ?Adult;

    public function findByEmail(Email $email): ?Adult;

    /**
     * L'adulte verrouillé (SELECT … FOR UPDATE) puis relu, ou null s'il n'existe plus.
     */
    public function lock(AdultId $id): ?Adult;

    /**
     * Les adultes dont la dernière connexion est avant cette date.
     *
     * @return list<Adult>
     */
    public function findLoggedInBefore(\DateTimeImmutable $date): array;

    public function add(Adult $adult): void;

    public function remove(Adult $adult): void;
}
