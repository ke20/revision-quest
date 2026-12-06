<?php

declare(strict_types=1);

namespace App\Domain\Device;

use App\Domain\Family\Child;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Clock\Clock;

/**
 * La carte de connexion d'un enfant : un secret long (QR code) et un code court (8 caractères) qui relient un appareil
 * sans parent à côté, avec le code de l'enfant (une carte perdue ne suffit pas). Une seule carte par enfant : la
 * régénérer remplace ses deux secrets, la désactiver la supprime. Seules les empreintes sont gardées.
 */
#[ORM\Entity]
#[ORM\Table(name: 'login_card')]
#[ORM\HasLifecycleCallbacks]
class LoginCard
{
    use TimestampsTrait;

    public const int CODE_LENGTH = 8;

    /** Codes de l'enfant faux de suite avec cette carte avant qu'elle soit désactivée (sans doute volée). */
    public const int MAX_PIN_ATTEMPTS = 5;

    #[ORM\Column]
    private int $failedPinAttempts = 0;

    /** Date de la carte en cours (création ou dernière régénération). */
    #[ORM\Column]
    private \DateTimeImmutable $issuedAt;

    private function __construct(
        #[ORM\Id]
        #[ORM\OneToOne]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Child $child,
        /** Empreintes (SecretHasher) du secret du QR code et du code court. */
        #[ORM\Column(length: 64, unique: true)]
        private string $secretHash,
        #[ORM\Column(length: 64, unique: true)]
        private string $codeHash,
    ) {
        $this->stampCreation();
        $this->issuedAt = $this->createdAt;
    }

    public static function issue(Child $child, string $secretHash, string $codeHash): self
    {
        return new self($child, $secretHash, $codeHash);
    }

    /**
     * Nouvelle carte : l'ancienne ne marche plus. Les appareils déjà reliés le restent.
     */
    public function renew(string $secretHash, string $codeHash): void
    {
        $this->secretHash = $secretHash;
        $this->codeHash = $codeHash;
        $this->issuedAt = Clock::get()->now();
        $this->failedPinAttempts = 0;
    }

    /**
     * Un code de l'enfant faux avec cette carte : les essais qui restent (0 : la carte est à désactiver).
     */
    public function recordFailedPinAttempt(): int
    {
        ++$this->failedPinAttempts;

        return max(0, self::MAX_PIN_ATTEMPTS - $this->failedPinAttempts);
    }

    /**
     * Carte et code justes : les essais faux repartent de zéro.
     */
    public function recordSuccess(): void
    {
        $this->failedPinAttempts = 0;
    }

    public function child(): Child
    {
        return $this->child;
    }

    public function issuedAt(): \DateTimeImmutable
    {
        return $this->issuedAt;
    }
}
