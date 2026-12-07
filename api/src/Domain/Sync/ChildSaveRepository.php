<?php

declare(strict_types=1);

namespace App\Domain\Sync;

use App\Domain\Family\ChildId;

interface ChildSaveRepository
{
    public function findByChild(ChildId $childId): ?ChildSave;

    public function add(ChildSave $save): void;
}
