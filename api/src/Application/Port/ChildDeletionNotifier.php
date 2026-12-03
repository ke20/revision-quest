<?php

declare(strict_types=1);

namespace App\Application\Port;

use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email;

/**
 * Prévient un parent qu'un autre parent a demandé la suppression d'un enfant qu'ils suivent ensemble.
 */
interface ChildDeletionNotifier
{
    public function notify(Email $to, Pseudo $pseudo, \DateTimeImmutable $deleteAt): void;
}
