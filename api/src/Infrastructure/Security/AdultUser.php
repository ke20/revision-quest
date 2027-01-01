<?php

declare(strict_types=1);

namespace App\Infrastructure\Security;

use App\Domain\Account\Adult;
use App\Domain\Account\AdultId;
use App\Domain\Account\AssistantTokenId;
use App\Domain\Shared\Email;
use Symfony\Component\Security\Core\User\UserInterface;

/**
 * L'adulte vu par Symfony Security. Identifiant : l'e-mail. Un adulte sans compte (première connexion) n'a pas encore
 * d'id : le compte naît quand le lien est utilisé. Rôle ROLE_ADULT par sa session, ROLE_ASSISTANT par un jeton
 * d'assistant (pare-feu assistant, security.yaml) ; les deux ont ROLE_COURSE_WRITER (role_hierarchy).
 */
final readonly class AdultUser implements UserInterface
{
    /**
     * @param non-empty-string $email
     */
    private function __construct(
        private string $email,
        private ?AdultId $id,
        private string $loginStamp,
        private ?AssistantTokenId $assistantTokenId = null,
    ) {
    }

    public static function of(Adult $adult): self
    {
        return new self(self::nonEmpty($adult->email()->value), $adult->id(), (string) $adult->loginCount());
    }

    /**
     * L'adulte à qui est ce jeton d'assistant, pour une requête de son assistant IA.
     */
    public static function assistant(AssistantTokenId $tokenId, AdultId $id, string $email): self
    {
        return new self(self::nonEmpty($email), $id, '', $tokenId);
    }

    /**
     * Le jeton d'assistant de la requête ; null pour la session de l'adulte.
     */
    public function assistantTokenId(): ?AssistantTokenId
    {
        return $this->assistantTokenId;
    }

    /**
     * Vrai pour une requête de l'assistant IA de l'adulte (jeton d'assistant) : elle ne voit aucun destinataire.
     */
    public function isAssistant(): bool
    {
        return $this->assistantTokenId instanceof AssistantTokenId;
    }

    /**
     * Pas encore de compte : le lien de connexion le créera.
     */
    public static function newcomer(Email $email): self
    {
        return new self(self::nonEmpty($email->value), null, '0');
    }

    /**
     * Fait partie de la signature du lien de connexion : change à chaque connexion, donc un lien ne sert qu'une fois.
     */
    public function getLoginStamp(): string
    {
        return $this->loginStamp;
    }

    public function id(): AdultId
    {
        return $this->id ?? throw new \LogicException('This adult has no account yet.');
    }

    public function getUserIdentifier(): string
    {
        return $this->email;
    }

    public function getRoles(): array
    {
        return $this->isAssistant() ? ['ROLE_ASSISTANT'] : ['ROLE_ADULT'];
    }

    /**
     * @return non-empty-string
     */
    private static function nonEmpty(string $email): string
    {
        return '' !== $email ? $email : throw new \InvalidArgumentException('Empty e-mail.');
    }
}
