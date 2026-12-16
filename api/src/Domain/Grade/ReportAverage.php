<?php

declare(strict_types=1);

namespace App\Domain\Grade;

use App\Domain\Family\Child;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\ORM\Mapping as ORM;

/**
 * La moyenne d'une matière sur une période, recopiée du bulletin par un parent, sur 20, avec celle de la classe
 * (facultative). Elle remplace la moyenne calculée à partir des notes de la période. Supprimer l'enfant la supprime.
 */
#[ORM\Entity]
#[ORM\Table(name: 'report_average')]
#[ORM\HasLifecycleCallbacks]
class ReportAverage
{
    use TimestampsTrait;

    #[ORM\Column]
    private float $value;

    #[ORM\Column(nullable: true)]
    private ?float $classAverage;

    private function __construct(
        #[ORM\Id]
        #[ORM\ManyToOne]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Child $child,
        #[ORM\Id]
        #[ORM\Column]
        private int $schoolYear,
        #[ORM\Id]
        #[ORM\Column]
        private int $period,
        /** Une matière de GradeSubject. */
        #[ORM\Id]
        #[ORM\Column(length: GradeSubject::MAX_LENGTH)]
        private string $subject,
        Mark $mark,
    ) {
        $this->rate($mark);
        $this->stampCreation();
    }

    /**
     * $mark : sur 20 (son coefficient ne compte pas). L'appelant vérifie la période avec les périodes de l'année.
     */
    public static function record(Child $child, SchoolYear $year, int $period, GradeSubject $subject, Mark $mark): self
    {
        Grade::assertAvailableFor($child);

        return new self($child, $year->value, $period, $subject->value, $mark);
    }

    public function change(Mark $mark): void
    {
        $this->rate($mark);
    }

    public function child(): Child
    {
        return $this->child;
    }

    public function schoolYear(): SchoolYear
    {
        return SchoolYear::of($this->schoolYear);
    }

    public function period(): int
    {
        return $this->period;
    }

    public function subject(): GradeSubject
    {
        return GradeSubject::from($this->subject);
    }

    public function value(): float
    {
        return $this->value;
    }

    public function classAverage(): ?float
    {
        return $this->classAverage;
    }

    private function rate(Mark $mark): void
    {
        $this->value = $mark->onTwenty();
        $this->classAverage = $mark->classAverageOnTwenty();
    }
}
