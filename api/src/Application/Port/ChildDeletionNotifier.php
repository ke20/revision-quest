<?php

declare(strict_types=1);

namespace App\Application\Port;

use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email;

/**
 * Prévient les parents d'un enfant qu'ils suivent ensemble : suppression demandée par un autre parent, demande
 * annulée, profil supprimé à l'échéance.
 */
interface ChildDeletionNotifier
{
    public function deletionRequested(Email $to, Pseudo $pseudo, \DateTimeImmutable $deleteAt): void;

    public function deletionCancelled(Email $to, Pseudo $pseudo): void;

    public function childDeleted(Email $to, Pseudo $pseudo): void;
}
