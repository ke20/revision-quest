<?php

declare(strict_types=1);

namespace App\Domain\Progress;

use App\Domain\Family\Child;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Clock\Clock;

/**
 * L'historique d'un monde pour un enfant : le meilleur résultat jamais vu dans ses sauvegardes, et la date de la
 * première sauvegarde où il est terminé. Une remise à zéro ou un import ne l'efface pas : seule la suppression de
 * l'enfant. updated_at : dernière amélioration.
 */
#[ORM\Entity]
#[ORM\Table(name: 'world_progress')]
#[ORM\HasLifecycleCallbacks]
class WorldProgress
{
    use TimestampsTrait;

    public const int MAX_STARS = 5;

    /** Mondes gardés par enfant (le catalogue en compte environ 460) : au-delà, un nouveau monde est ignoré. */
    public const int MAX_PER_CHILD = 2000;

    #[ORM\Column]
    private int $stars = 0;

    #[ORM\Column]
    private float $accuracy = 0.0;

    #[ORM\Column]
    private bool $completed = false;

    #[ORM\Column(nullable: true)]
    private ?\DateTimeImmutable $firstCompletedAt = null;

    private function __construct(
        #[ORM\Id]
        #[ORM\ManyToOne]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Child $child,
        #[ORM\Id]
        #[ORM\Column(length: ChildEvent::PACK_MAX_LENGTH)]
        private string $pack,
        #[ORM\Id]
        #[ORM\Column(length: ChildEvent::WORLD_MAX_LENGTH)]
        private string $world,
    ) {
        $this->stampCreation();
    }

    public static function start(Child $child, string $pack, string $world): self
    {
        return new self($child, $pack, $world);
    }

    /**
     * Un résultat lu dans une sauvegarde : garde le meilleur. Rien ne baisse (remise à zéro : rien ne change).
     */
    public function record(int $stars, float $accuracy, bool $completed): void
    {
        $stars = max(0, min(self::MAX_STARS, $stars));
        $accuracy = max(0.0, min(1.0, $accuracy));
        if ($stars > $this->stars) {
            $this->stars = $stars;
        }
        if ($accuracy > $this->accuracy) {
            $this->accuracy = $accuracy;
        }
        if ($completed && !$this->completed) {
            $this->completed = true;
            $this->firstCompletedAt = Clock::get()->now();
        }
    }

    public function child(): Child
    {
        return $this->child;
    }

    public function pack(): string
    {
        return $this->pack;
    }

    public function world(): string
    {
        return $this->world;
    }

    public function stars(): int
    {
        return $this->stars;
    }

    public function accuracy(): float
    {
        return $this->accuracy;
    }

    public function isCompleted(): bool
    {
        return $this->completed;
    }

    public function firstCompletedAt(): ?\DateTimeImmutable
    {
        return $this->firstCompletedAt;
    }
}
