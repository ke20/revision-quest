<?php

declare(strict_types=1);

namespace App\Domain\Account;

use App\Domain\Shared\TimestampsTrait;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Clock\Clock;

/**
 * « Rester connecté 30 jours » sur un appareil : le cookie rq_remember porte une série (fixe) et un jeton, renouvelé
 * à chaque reconnexion. Seules leurs empreintes sont gardées. Supprimée avec le compte, à la déconnexion de cet
 * appareil, ou par la purge après LIFETIME sans reconnexion.
 */
#[ORM\Entity]
#[ORM\Table(name: 'persistent_login')]
#[ORM\HasLifecycleCallbacks]
class PersistentLogin
{
    use TimestampsTrait;

    /** Durée sans reconnexion après laquelle la connexion gardée ne sert plus (security.yaml : remember_me.lifetime). */
    public const string LIFETIME = 'P30D';

    /** Après un renouvellement, l'ancien jeton reste accepté ce nombre de secondes : des requêtes parties en même temps
     * le portent encore. */
    public const int PREVIOUS_TOKEN_GRACE = 60;

    #[ORM\Id]
    #[ORM\Column(type: 'persistent_login_id')]
    private PersistentLoginId $id;

    /** Empreinte du jeton précédent, jusqu'au prochain renouvellement. */
    #[ORM\Column(length: 64, nullable: true)]
    private ?string $previousTokenHash = null;

    /** Dernière reconnexion (création, puis chaque renouvellement du jeton). */
    #[ORM\Column]
    private \DateTimeImmutable $lastUsedAt;

    private function __construct(
        #[ORM\ManyToOne]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Adult $adult,
        /** Empreinte de la série (SecretHasher), jamais la série. */
        #[ORM\Column(length: 64, unique: true)]
        private string $seriesHash,
        /** Empreinte du jeton en cours (SecretHasher), jamais le jeton. */
        #[ORM\Column(length: 64)]
        private string $tokenHash,
    ) {
        $this->id = PersistentLoginId::generate();
        $this->stampCreation();
        $this->lastUsedAt = $this->createdAt;
    }

    public static function start(Adult $adult, string $seriesHash, string $tokenHash): self
    {
        return new self($adult, $seriesHash, $tokenHash);
    }

    /**
     * Nouveau jeton à la reconnexion ; l'ancien reste accepté PREVIOUS_TOKEN_GRACE secondes.
     */
    public function renew(string $tokenHash): void
    {
        $this->previousTokenHash = $this->tokenHash;
        $this->tokenHash = $tokenHash;
        $this->lastUsedAt = Clock::get()->now();
    }

    /**
     * Le jeton en cours, ou le précédent s'il vient d'être remplacé.
     */
    public function accepts(string $tokenHash): bool
    {
        if (hash_equals($this->tokenHash, $tokenHash)) {
            return true;
        }

        return null !== $this->previousTokenHash
            && Clock::get()->now()->getTimestamp() <= $this->lastUsedAt->getTimestamp() + self::PREVIOUS_TOKEN_GRACE
            && hash_equals($this->previousTokenHash, $tokenHash);
    }

    public function adult(): Adult
    {
        return $this->adult;
    }

    public function tokenHash(): string
    {
        return $this->tokenHash;
    }

    public function lastUsedAt(): \DateTimeImmutable
    {
        return $this->lastUsedAt;
    }
}
