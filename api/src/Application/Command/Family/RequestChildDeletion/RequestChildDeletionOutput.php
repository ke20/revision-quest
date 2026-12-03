<?php

declare(strict_types=1);

namespace App\Application\Command\Family\RequestChildDeletion;

use App\Application\Bus\Output;
use App\Application\Query\Family\PendingDeletionOutput;

final readonly class RequestChildDeletionOutput implements Output
{
    /**
     * @param PendingDeletionOutput|null $pendingDeletion la demande en cours ; null : supprimé tout de suite (seul parent)
     */
    public function __construct(
        public ?PendingDeletionOutput $pendingDeletion,
    ) {
    }
}
