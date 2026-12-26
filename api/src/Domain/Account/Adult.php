<?php

declare(strict_types=1);

namespace App\Domain\Account;

use App\Domain\Account\Exception\RoleLockedException;
use App\Domain\Account\Exception\WrongRoleException;
use App\Domain\Family\Exception\PrivacyNotAcceptedException;
use App\Domain\Shared\Email;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Clock\Clock;

/**
 * Le compte d'un adulte, parent ou enseignant (un seul rôle par compte). Seule donnée personnelle : l'e-mail. Créé à la
 * première connexion par le lien e-mail, sans mot de passe ; le rôle se choisit ensuite, après la politique de
 * confidentialité.
 */
#[ORM\Entity]
#[ORM\Table(name: 'adult')]
#[ORM\HasLifecycleCallbacks]
class Adult
{
    use TimestampsTrait;

    /** Un compte sans connexion pendant cette durée est supprimé. */
    public const string INACTIVE_FOR = 'P2Y';

    /** Les e-mails d'avertissement, tant de jours avant la suppression ; elle n'arrive jamais avant le délai du dernier
     * avertissement envoyé. */
    public const array DELETION_WARNINGS = ['P30D', 'P7D'];

    #[ORM\Id]
    #[ORM\Column(type: 'adult_id')]
    private AdultId $id;

    #[ORM\Column]
    private \DateTimeImmutable $lastLoginAt;

    /** Nombre de connexions : signe les liens de connexion, qui ne servent donc qu'une fois. */
    #[ORM\Column]
    private int $loginCount = 1;

    #[ORM\Column(nullable: true)]
    private ?\DateTimeImmutable $privacyAcceptedAt = null;

    /** null tant que le rôle n'est pas choisi. */
    #[ORM\Column(length: Role::MAX_LENGTH, nullable: true, enumType: Role::class)]
    private ?Role $role = null;

    /** Date du dernier e-mail d'avertissement avant suppression (INACTIVE_FOR sans connexion) ; remis à null à chaque
     * connexion. */
    #[ORM\Column(nullable: true)]
    private ?\DateTimeImmutable $deletionWarnedAt = null;

    /** Nombre d'e-mails d'avertissement envoyés (DELETION_WARNINGS) ; remis à 0 à chaque connexion. */
    #[ORM\Column(options: ['default' => 0])]
    private int $deletionWarnings = 0;

    private function __construct(
        #[ORM\Column(type: 'email', length: Email::MAX_LENGTH, unique: true)]
        private Email $email,
    ) {
        $this->id = AdultId::generate();
        $this->stampCreation();
        $this->lastLoginAt = $this->createdAt;
    }

    /**
     * Premier passage par le lien de connexion : le compte naît connecté.
     */
    public static function firstLogin(Email $email): self
    {
        return new self($email);
    }

    public function logIn(): void
    {
        ++$this->loginCount;
        $this->returnVisit();
    }

    /**
     * Reconnexion par « Rester connecté 30 jours » : compte comme une connexion pour les comptes inactifs, sans changer
     * loginCount (les liens déjà envoyés restent valables).
     */
    public function returnVisit(): void
    {
        $this->lastLoginAt = Clock::get()->now();
        $this->deletionWarnedAt = null;
        $this->deletionWarnings = 0;
    }

    /**
     * La date de suppression du compte sans connexion : INACTIVE_FOR après la dernière connexion, et au moins le délai
     * du dernier avertissement après son envoi.
     */
    public function inactivityDeletionAt(): \DateTimeImmutable
    {
        $due = $this->lastLoginAt->add(new \DateInterval(self::INACTIVE_FOR));
        $delay = self::DELETION_WARNINGS[$this->deletionWarnings - 1] ?? null;
        if (null === $delay || !$this->deletionWarnedAt instanceof \DateTimeImmutable) {
            return $due;
        }

        return max($due, $this->deletionWarnedAt->add(new \DateInterval($delay)));
    }

    public function inactivityStep(\DateTimeImmutable $now): InactivityStep
    {
        $deletionAt = $this->inactivityDeletionAt();
        if ($this->deletionWarnings >= \count(self::DELETION_WARNINGS)) {
            return $now >= $deletionAt ? InactivityStep::Delete : InactivityStep::Nothing;
        }

        return $now >= $deletionAt->sub(new \DateInterval(self::DELETION_WARNINGS[$this->deletionWarnings])) ? InactivityStep::Warn : InactivityStep::Nothing;
    }

    /**
     * Un e-mail d'avertissement part : la date de suppression qu'il annonce.
     */
    public function warnOfDeletion(): \DateTimeImmutable
    {
        $this->deletionWarnedAt = Clock::get()->now();
        ++$this->deletionWarnings;

        return $this->inactivityDeletionAt();
    }

    public function deletionWarnings(): int
    {
        return $this->deletionWarnings;
    }

    /**
     * L'avertissement envoyé est le dernier avant la suppression.
     */
    public function lastDeletionWarning(): bool
    {
        return $this->deletionWarnings >= \count(self::DELETION_WARNINGS);
    }

    /**
     * La politique de confidentialité, acceptée une fois (la première date est gardée).
     */
    public function acceptPrivacy(): void
    {
        $this->privacyAcceptedAt ??= Clock::get()->now();
    }

    /**
     * Le rôle du compte, après la politique de confidentialité. Il se change tant que le compte ne suit aucun enfant,
     * n'a aucune classe et n'a écrit aucun chapitre ($inUse) ; ensuite il est fixé.
     *
     * @throws PrivacyNotAcceptedException
     * @throws RoleLockedException
     */
    public function chooseRole(Role $role, bool $inUse): void
    {
        if (!$this->hasAcceptedPrivacy()) {
            throw PrivacyNotAcceptedException::forAdult($this->id);
        }
        if ($role === $this->role) {
            return;
        }
        if ($inUse) {
            throw RoleLockedException::of($this->id);
        }
        $this->role = $role;
    }

    /**
     * Une action réservée à un rôle : la politique de confidentialité d'abord, puis le rôle.
     *
     * @throws PrivacyNotAcceptedException
     * @throws WrongRoleException
     */
    public function requireRole(Role $role): void
    {
        if (!$this->hasAcceptedPrivacy()) {
            throw PrivacyNotAcceptedException::forAdult($this->id);
        }
        if ($role !== $this->role) {
            throw WrongRoleException::of($this->id, $role);
        }
    }

    public function role(): ?Role
    {
        return $this->role;
    }

    public function id(): AdultId
    {
        return $this->id;
    }

    public function email(): Email
    {
        return $this->email;
    }

    public function lastLoginAt(): \DateTimeImmutable
    {
        return $this->lastLoginAt;
    }

    public function loginCount(): int
    {
        return $this->loginCount;
    }

    public function privacyAcceptedAt(): ?\DateTimeImmutable
    {
        return $this->privacyAcceptedAt;
    }

    public function hasAcceptedPrivacy(): bool
    {
        return $this->privacyAcceptedAt instanceof \DateTimeImmutable;
    }

    public function deletionWarnedAt(): ?\DateTimeImmutable
    {
        return $this->deletionWarnedAt;
    }
}
