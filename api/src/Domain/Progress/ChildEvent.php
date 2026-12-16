<?php

declare(strict_types=1);

namespace App\Domain\Progress;

use App\Domain\Family\Child;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\ORM\Mapping as ORM;

/**
 * Un événement envoyé par le jeu : une mauvaise réponse (chapitre, exercice, réponse donnée) ou une session (chapitre,
 * monde, durée, et exercices répondus et justes du premier coup pour un jeu qui les compte). Jamais dans la
 * sauvegarde. Son id vient du jeu : un événement déjà reçu est ignoré. Gardé tant que l'enfant existe ; created_at est
 * la date de réception.
 */
#[ORM\Entity]
#[ORM\Table(name: 'child_event')]
#[ORM\Index(name: 'idx_child_event_child_type_occurred', columns: ['child_id', 'type', 'occurred_at'])]
#[ORM\HasLifecycleCallbacks]
class ChildEvent
{
    use TimestampsTrait;

    public const int PACK_MAX_LENGTH = 153;

    public const int GIVEN_MAX_LENGTH = 300;

    public const int WORLD_MAX_LENGTH = 40;

    /** Une session plus longue : l'onglet était sans doute oublié ouvert. */
    public const int MAX_SECONDS = 14400;

    /** Exercices répondus en une session, au plus. */
    public const int MAX_ANSWERED = 500;

    /** Chapitres rendus par les statistiques, au plus (les plus récemment joués). Le chemin d'un chapitre vient de
     * l'appareil : il suit le motif du contrat mais n'est pas comparé au catalogue, donc sans cette borne un appareil
     * relié pourrait en inventer assez pour alourdir la réponse sans fin. */
    public const int MAX_CHAPTERS_IN_STATS = 300;

    private function __construct(
        #[ORM\Id]
        #[ORM\Column(type: 'event_id')]
        private EventId $id,
        #[ORM\ManyToOne]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Child $child,
        #[ORM\Column(length: EventType::MAX_LENGTH, enumType: EventType::class)]
        private EventType $type,
        /** Date de l'erreur, ou début de la session (horloge de l'appareil). */
        #[ORM\Column]
        private \DateTimeImmutable $occurredAt,
        /** Chemin du chapitre (`5e/maths/fractions`). */
        #[ORM\Column(length: self::PACK_MAX_LENGTH)]
        private string $pack,
        /** Erreur : id (UUID) de l'exercice dans le chapitre. */
        #[ORM\Column(type: 'guid', nullable: true)]
        private ?string $exercise = null,
        /** Erreur : la réponse donnée. */
        #[ORM\Column(length: self::GIVEN_MAX_LENGTH, nullable: true)]
        private ?string $given = null,
        /** Session : le monde. */
        #[ORM\Column(length: self::WORLD_MAX_LENGTH, nullable: true)]
        private ?string $world = null,
        /** Session : durée en secondes. */
        #[ORM\Column(nullable: true)]
        private ?int $seconds = null,
        /** Session : exercices répondus (null pour un jeu qui ne les comptait pas). */
        #[ORM\Column(nullable: true)]
        private ?int $answered = null,
        /** Session : parmi eux, justes du premier coup. */
        #[ORM\Column(nullable: true)]
        private ?int $correct = null,
    ) {
        $this->stampCreation();
    }

    public static function mistake(EventId $id, Child $child, \DateTimeImmutable $occurredAt, string $pack, string $exercise, string $given): self
    {
        if (mb_strlen($given) > self::GIVEN_MAX_LENGTH) {
            throw new \InvalidArgumentException(\sprintf('The answer has at most %d characters.', self::GIVEN_MAX_LENGTH));
        }

        return new self($id, $child, EventType::Mistake, $occurredAt, $pack, exercise: $exercise, given: $given);
    }

    public static function session(EventId $id, Child $child, \DateTimeImmutable $occurredAt, string $pack, string $world, int $seconds, ?int $answered = null, ?int $correct = null): self
    {
        if ($seconds < 1 || $seconds > self::MAX_SECONDS) {
            throw new \InvalidArgumentException(\sprintf('A session lasts from 1 to %d seconds.', self::MAX_SECONDS));
        }
        if ((null === $answered) !== (null === $correct)) {
            throw new \InvalidArgumentException('The answered and correct counts go together.');
        }
        if (null !== $answered && ($answered < 0 || $answered > self::MAX_ANSWERED || $correct < 0 || $correct > $answered)) {
            throw new \InvalidArgumentException(\sprintf('From 0 to %d answered, and at most as many correct.', self::MAX_ANSWERED));
        }

        return new self($id, $child, EventType::Session, $occurredAt, $pack, world: $world, seconds: $seconds, answered: $answered, correct: $correct);
    }

    public function id(): EventId
    {
        return $this->id;
    }

    public function child(): Child
    {
        return $this->child;
    }

    public function type(): EventType
    {
        return $this->type;
    }

    public function occurredAt(): \DateTimeImmutable
    {
        return $this->occurredAt;
    }

    public function pack(): string
    {
        return $this->pack;
    }

    public function exercise(): ?string
    {
        return $this->exercise;
    }

    public function given(): ?string
    {
        return $this->given;
    }

    public function world(): ?string
    {
        return $this->world;
    }

    public function seconds(): ?int
    {
        return $this->seconds;
    }

    public function answered(): ?int
    {
        return $this->answered;
    }

    public function correct(): ?int
    {
        return $this->correct;
    }
}
