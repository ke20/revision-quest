<?php

declare(strict_types=1);

namespace App\Application\Port;

use App\Domain\Shared\Email;

/**
 * Prévient un adulte que son compte, sans connexion depuis longtemps, va être supprimé.
 */
interface InactiveAccountNotifier
{
    /**
     * @param bool $last le dernier avertissement avant la suppression
     */
    public function deletionPlanned(Email $to, \DateTimeImmutable $deletionAt, bool $last): void;
}
