<?php

declare(strict_types=1);

namespace App\Domain\Family;

use App\Domain\Account\Adult;
use App\Domain\Shared\Email;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Clock\Clock;

/**
 * L'invitation d'un autre parent à suivre un enfant, envoyée par e-mail. Seul l'adulte connecté avec cette adresse
 * l'accepte : la connexion par lien prouve l'adresse, il n'y a pas de jeton. Valable 7 jours, à usage unique ; une
 * nouvelle invitation à la même adresse la renouvelle. Les invitations échues sont purgées par une tâche planifiée
 * (étape 9).
 */
#[ORM\Entity]
#[ORM\Table(name: 'invitation')]
#[ORM\UniqueConstraint(name: 'uniq_invitation_child_email', columns: ['child_id', 'email'])]
#[ORM\Index(name: 'idx_invitation_email', columns: ['email'])]
#[ORM\HasLifecycleCallbacks]
class Invitation
{
    use TimestampsTrait;

    public const string VALIDITY = '+7 days';

    #[ORM\Id]
    #[ORM\Column(type: 'invitation_id')]
    private InvitationId $id;

    #[ORM\Column]
    private \DateTimeImmutable $expiresAt;

    private function __construct(
        #[ORM\ManyToOne]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Child $child,
        /** L'adresse invitée (normalisée, comme celle d'un compte). */
        #[ORM\Column(type: 'email', length: Email::MAX_LENGTH)]
        private Email $email,
        /** Le parent qui a invité ; son compte supprimé, l'invitation part avec lui. */
        #[ORM\ManyToOne]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Adult $invitedBy,
    ) {
        $this->id = InvitationId::generate();
        $this->stampCreation();
        $this->expiresAt = $this->createdAt->modify(self::VALIDITY);
    }

    public static function send(Child $child, Email $email, Adult $invitedBy): self
    {
        return new self($child, $email, $invitedBy);
    }

    /**
     * Une nouvelle invitation à la même adresse : 7 jours de plus, au nom du parent qui l'envoie.
     */
    public function renew(Adult $invitedBy): void
    {
        $this->invitedBy = $invitedBy;
        $this->expiresAt = Clock::get()->now()->modify(self::VALIDITY);
    }

    public function isExpired(): bool
    {
        return Clock::get()->now() >= $this->expiresAt;
    }

    public function isFor(Email $email): bool
    {
        return $this->email->equals($email);
    }

    public function id(): InvitationId
    {
        return $this->id;
    }

    public function child(): Child
    {
        return $this->child;
    }

    public function email(): Email
    {
        return $this->email;
    }

    public function invitedBy(): Adult
    {
        return $this->invitedBy;
    }

    public function expiresAt(): \DateTimeImmutable
    {
        return $this->expiresAt;
    }
}
