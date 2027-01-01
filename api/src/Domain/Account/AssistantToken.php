<?php

declare(strict_types=1);

namespace App\Domain\Account;

use App\Domain\Device\Secret;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Clock\Clock;

/**
 * Le jeton qu'un adulte donne à son assistant IA pour lire et écrire ses chapitres. Le jeton (PREFIX puis 43
 * caractères base64url, 256 bits) n'est montré qu'à sa création ; seule son empreinte SHA-256 est gardée. Valable
 * LIFETIME, MAX_PER_ADULT en cours par adulte. Supprimé à sa révocation, avec le compte, ou par la purge une fois
 * expiré.
 */
#[ORM\Entity]
#[ORM\Table(name: 'assistant_token')]
#[ORM\Index(name: 'assistant_token_adult', columns: ['adult_id'])]
#[ORM\HasLifecycleCallbacks]
class AssistantToken
{
    use TimestampsTrait;

    public const string PREFIX = 'rq_at_';

    public const string LIFETIME = 'P90D';

    public const int MAX_PER_ADULT = 5;

    /** Intervalle minimal entre deux écritures de lastUsedAt : une requête de l'assistant n'écrit pas à chaque fois. */
    public const int LAST_USED_PRECISION = 3600;

    #[ORM\Id]
    #[ORM\Column(type: 'assistant_token_id')]
    private AssistantTokenId $id;

    #[ORM\Column]
    private \DateTimeImmutable $expiresAt;

    #[ORM\Column(nullable: true)]
    private ?\DateTimeImmutable $lastUsedAt = null;

    private function __construct(
        #[ORM\ManyToOne]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Adult $adult,
        #[ORM\Column(type: 'assistant_token_label', length: AssistantTokenLabel::MAX_LENGTH)]
        private AssistantTokenLabel $label,
        /** Empreinte SHA-256 du jeton (hashOf()), jamais le jeton. */
        #[ORM\Column(length: 64, unique: true)]
        private string $tokenHash,
    ) {
        $this->id = AssistantTokenId::generate();
        $this->stampCreation();
        $this->expiresAt = $this->createdAt->add(new \DateInterval(self::LIFETIME));
    }

    /**
     * Crée le jeton ; rend l'entité et le jeton en clair, à montrer une seule fois.
     *
     * @return array{self, string}
     */
    public static function issue(Adult $adult, AssistantTokenLabel $label): array
    {
        $token = self::PREFIX.Secret::token();

        return [new self($adult, $label, self::hashOf($token)), $token];
    }

    /**
     * L'empreinte d'un jeton, telle que gardée en base.
     */
    public static function hashOf(string $token): string
    {
        return hash('sha256', $token);
    }

    /**
     * Vrai pour un texte qui a la forme d'un jeton (PREFIX puis 43 caractères base64url).
     */
    public static function looksLikeToken(string $value): bool
    {
        return 1 === preg_match('/^'.self::PREFIX.'[A-Za-z0-9_-]{43}$/D', $value);
    }

    public function isExpired(\DateTimeImmutable $now): bool
    {
        return $now >= $this->expiresAt;
    }

    /**
     * Note l'usage du jeton, au plus une fois par LAST_USED_PRECISION secondes ; vrai s'il a changé.
     */
    public function recordUse(): bool
    {
        $now = Clock::get()->now();
        if ($this->lastUsedAt instanceof \DateTimeImmutable && $now->getTimestamp() - $this->lastUsedAt->getTimestamp() < self::LAST_USED_PRECISION) {
            return false;
        }
        $this->lastUsedAt = $now;

        return true;
    }

    public function id(): AssistantTokenId
    {
        return $this->id;
    }

    public function adult(): Adult
    {
        return $this->adult;
    }

    public function label(): AssistantTokenLabel
    {
        return $this->label;
    }

    public function expiresAt(): \DateTimeImmutable
    {
        return $this->expiresAt;
    }

    public function lastUsedAt(): ?\DateTimeImmutable
    {
        return $this->lastUsedAt;
    }
}
