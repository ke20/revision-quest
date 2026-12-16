<?php

declare(strict_types=1);

namespace App\Domain\Family;

use App\Domain\Account\AdultId;
use App\Domain\Shared\Email;

interface InvitationRepository
{
    /**
     * L'invitation, échue ou non.
     */
    public function find(InvitationId $id): ?Invitation;

    /**
     * L'invitation de cet enfant à cette adresse, échue ou non.
     */
    public function findForChild(ChildId $childId, Email $email): ?Invitation;

    /**
     * @return list<Invitation> les invitations de cet enfant envoyées par cet adulte, échues ou non
     */
    public function findSentForChild(ChildId $childId, AdultId $adultId): array;

    /**
     * @return list<Invitation> les invitations pas échues de cet enfant, de la plus ancienne à la plus récente
     */
    public function findPendingForChild(ChildId $childId): array;

    /**
     * @return list<Invitation> les invitations pas échues envoyées à cette adresse, de la plus ancienne à la plus récente
     */
    public function findPendingForEmail(Email $email): array;

    public function add(Invitation $invitation): void;

    public function remove(Invitation $invitation): void;

    /**
     * Supprime les invitations échus ; rend leur nombre.
     */
    public function removeExpired(\DateTimeImmutable $now): int;
}
