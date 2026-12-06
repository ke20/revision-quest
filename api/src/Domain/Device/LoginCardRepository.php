<?php

declare(strict_types=1);

namespace App\Domain\Device;

use App\Domain\Family\ChildId;

interface LoginCardRepository
{
    public function findByChild(ChildId $childId): ?LoginCard;

    /**
     * La carte dont le secret ou le code court a cette empreinte.
     */
    public function findByHash(string $hash): ?LoginCard;

    public function add(LoginCard $card): void;

    public function remove(LoginCard $card): void;
}
