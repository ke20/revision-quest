<?php

declare(strict_types=1);

namespace App\Domain\Device;

use App\Domain\Classroom\Classroom;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Clock\Clock;

/**
 * Un code créé par un enseignant pour préparer un ordinateur de l'école comme poste de sa classe : 8 caractères,
 * valable 10 minutes, supprimé quand il sert (comme le code de liaison d'un parent). Seule son empreinte est gardée.
 * Les codes expirés sont purgés par une tâche planifiée (étape 9).
 */
#[ORM\Entity]
#[ORM\Table(name: 'class_post_code')]
#[ORM\HasLifecycleCallbacks]
class ClassPostCode
{
    use TimestampsTrait;

    public const int LENGTH = 8;

    public const string VALIDITY = '+10 minutes';

    #[ORM\Id]
    #[ORM\Column(type: 'class_post_code_id')]
    private ClassPostCodeId $id;

    #[ORM\Column]
    private \DateTimeImmutable $expiresAt;

    private function __construct(
        // la classe supprimée, ses codes partent avec elle
        #[ORM\ManyToOne]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Classroom $classroom,
        /** Empreinte du code (SecretHasher), jamais le code. */
        #[ORM\Column(length: 64, unique: true)]
        private string $codeHash,
    ) {
        $this->id = ClassPostCodeId::generate();
        $this->stampCreation();
        $this->expiresAt = $this->createdAt->modify(self::VALIDITY);
    }

    public static function issue(Classroom $classroom, string $codeHash): self
    {
        return new self($classroom, $codeHash);
    }

    public function isExpired(): bool
    {
        return Clock::get()->now() >= $this->expiresAt;
    }

    public function classroom(): Classroom
    {
        return $this->classroom;
    }

    public function expiresAt(): \DateTimeImmutable
    {
        return $this->expiresAt;
    }
}
