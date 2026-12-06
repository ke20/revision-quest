<?php

declare(strict_types=1);

namespace App\Domain\Device;

use App\Domain\Family\Child;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Clock\Clock;

/**
 * Un code créé par un parent pour relier un appareil à son enfant : 8 caractères, valable 10 minutes, supprimé quand
 * il sert. Seule son empreinte est gardée. Les codes expirés sont purgés par une tâche planifiée (étape 9).
 */
#[ORM\Entity]
#[ORM\Table(name: 'pairing_code')]
#[ORM\HasLifecycleCallbacks]
class PairingCode
{
    use TimestampsTrait;

    public const int LENGTH = 8;

    public const string VALIDITY = '+10 minutes';

    #[ORM\Id]
    #[ORM\Column(type: 'pairing_code_id')]
    private PairingCodeId $id;

    #[ORM\Column]
    private \DateTimeImmutable $expiresAt;

    private function __construct(
        #[ORM\ManyToOne]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Child $child,
        /** Empreinte du code (SecretHasher), jamais le code. */
        #[ORM\Column(length: 64, unique: true)]
        private string $codeHash,
    ) {
        $this->id = PairingCodeId::generate();
        $this->stampCreation();
        $this->expiresAt = $this->createdAt->modify(self::VALIDITY);
    }

    public static function issue(Child $child, string $codeHash): self
    {
        return new self($child, $codeHash);
    }

    public function isExpired(): bool
    {
        return Clock::get()->now() >= $this->expiresAt;
    }

    public function child(): Child
    {
        return $this->child;
    }

    public function expiresAt(): \DateTimeImmutable
    {
        return $this->expiresAt;
    }
}
