<?php

declare(strict_types=1);

namespace App\Domain\Grade;

use App\Domain\Family\Child;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\ORM\Mapping as ORM;

/**
 * Les périodes d'une année scolaire réglées par un parent pour un enfant. Sans réglage, l'année a les périodes par
 * défaut (Periods::byDefault()). Supprimer l'enfant supprime ses réglages.
 */
#[ORM\Entity]
#[ORM\Table(name: 'grading_year')]
#[ORM\HasLifecycleCallbacks]
class GradingYear
{
    use TimestampsTrait;

    #[ORM\Column(length: PeriodKind::MAX_LENGTH, enumType: PeriodKind::class)]
    private PeriodKind $kind;

    /** @var list<string> les fins des périodes, AAAA-MM-JJ */
    #[ORM\Column(type: 'json')]
    private array $ends;

    private function __construct(
        #[ORM\Id]
        #[ORM\ManyToOne]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Child $child,
        #[ORM\Id]
        #[ORM\Column]
        private int $schoolYear,
        Periods $periods,
    ) {
        $this->set($periods);
        $this->stampCreation();
    }

    public static function of(Child $child, SchoolYear $year, Periods $periods): self
    {
        Grade::assertAvailableFor($child);

        return new self($child, $year->value, $periods);
    }

    /**
     * Change les périodes ; rend vrai si le découpage (trimestres, semestres…) change.
     */
    public function change(Periods $periods): bool
    {
        $kindChanged = $periods->kind !== $this->kind;
        $this->set($periods);

        return $kindChanged;
    }

    public function schoolYear(): SchoolYear
    {
        return SchoolYear::of($this->schoolYear);
    }

    public function periods(): Periods
    {
        return Periods::fromDatabase($this->kind, array_map(Day::fromString(...), $this->ends));
    }

    private function set(Periods $periods): void
    {
        $this->kind = $periods->kind;
        $ends = array_map(strval(...), $periods->ends);
        // même valeur : rien ne change pour Doctrine
        if (!isset($this->ends) || $ends !== $this->ends) {
            $this->ends = $ends;
        }
    }
}
