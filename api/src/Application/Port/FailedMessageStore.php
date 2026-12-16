<?php

declare(strict_types=1);

namespace App\Application\Port;

/**
 * Les messages (e-mails) que le worker n'a pas pu traiter après ses réessais, gardés pour être relancés à la main.
 */
interface FailedMessageStore
{
    /**
     * Supprime ceux arrivés dans la file avant cette date ; rend leur nombre.
     */
    public function removeOlderThan(\DateTimeImmutable $date): int;
}
