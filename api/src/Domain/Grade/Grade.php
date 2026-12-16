<?php

declare(strict_types=1);

namespace App\Domain\Grade;

use App\Domain\Family\Child;
use App\Domain\Grade\Exception\GradesUnavailableException;
use App\Domain\Grade\Exception\InvalidGradeException;
use App\Domain\Shared\TimestampsTrait;
use Doctrine\ORM\Mapping as ORM;

/**
 * La note d'un devoir, saisie par un parent : matière, jour, note sur un barème, coefficient, moyenne de la classe et
 * intitulé facultatifs. Elle est rangée dans l'année scolaire de son jour. Supprimer l'enfant supprime ses notes.
 */
#[ORM\Entity]
#[ORM\Table(name: 'grade')]
#[ORM\Index(name: 'grade_child_school_year', columns: ['child_id', 'school_year'])]
#[ORM\HasLifecycleCallbacks]
class Grade
{
    use TimestampsTrait;

    /** Notes au plus par enfant et par année scolaire (une quinzaine de matières, plus de 20 notes chacune). */
    public const int MAX_PER_YEAR = 400;

    #[ORM\Id]
    #[ORM\Column(type: 'grade_id')]
    private GradeId $id;

    #[ORM\Column]
    private int $schoolYear;

    #[ORM\Column(type: 'date_immutable')]
    private \DateTimeImmutable $date;

    #[ORM\Column]
    private float $value;

    #[ORM\Column]
    private float $outOf;

    #[ORM\Column]
    private float $coefficient;

    #[ORM\Column(nullable: true)]
    private ?float $classAverage;

    private function __construct(
        #[ORM\ManyToOne]
        #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
        private Child $child,
        #[ORM\Column(length: GradeSubject::MAX_LENGTH, enumType: GradeSubject::class)]
        private GradeSubject $subject,
        Day $day,
        Mark $mark,
        #[ORM\Column(type: 'grade_label', length: GradeLabel::MAX_LENGTH, nullable: true)]
        private ?GradeLabel $label,
    ) {
        $this->id = GradeId::generate();
        $this->moveTo($day);
        $this->rate($mark);
        $this->stampCreation();
    }

    /**
     * Une note pour un enfant qui a des notes (6e et après), d'un jour passé de cette année scolaire ou de la
     * précédente.
     *
     * @throws GradesUnavailableException
     * @throws InvalidGradeException
     */
    public static function record(Child $child, GradeSubject $subject, Day $day, Mark $mark, ?GradeLabel $label = null): self
    {
        self::assertAvailableFor($child);
        self::assertRecordable($day);

        return new self($child, $subject, $day, $mark, $label);
    }

    /**
     * @throws GradesUnavailableException avant la 6e
     */
    public static function assertAvailableFor(Child $child): void
    {
        if (!$child->level()->hasGrades()) {
            throw GradesUnavailableException::for($child->id());
        }
    }

    /**
     * Un jour où l'on peut noter un devoir : pas dans le futur, pas avant l'année scolaire précédente.
     *
     * @throws InvalidGradeException
     */
    public static function assertRecordable(Day $day): void
    {
        if ($day->isAfter(Day::today())) {
            throw InvalidGradeException::field('date', 'La date du devoir est dans le futur.');
        }
        $first = SchoolYear::current()->previous()->first();
        if ($day->isBefore($first)) {
            throw InvalidGradeException::field('date', \sprintf('La date du devoir est le %s ou après (année scolaire précédente).', $first));
        }
    }

    /**
     * Une année scolaire dont on règle les périodes ou les moyennes du bulletin : l'année en cours ou la précédente.
     *
     * @throws InvalidGradeException
     */
    public static function assertEditableYear(SchoolYear $year): void
    {
        if (!self::isEditableYear($year)) {
            throw InvalidGradeException::field('year', self::editableYearsMessage());
        }
    }

    /**
     * Corrige la note, si elle est de l'année scolaire en cours ou de la précédente. $day : un nouveau jour (vérifié
     * comme à la saisie), null pour garder le sien.
     *
     * @throws InvalidGradeException
     */
    public function correct(GradeSubject $subject, ?Day $day, Mark $mark, ?GradeLabel $label): void
    {
        if (!self::isEditableYear($this->schoolYear())) {
            throw InvalidGradeException::field('date', self::editableYearsMessage());
        }
        if ($day instanceof Day && !$day->equals($this->day())) {
            self::assertRecordable($day);
            $this->moveTo($day);
        }
        $this->subject = $subject;
        $this->rate($mark);
        // même valeur : on garde l'objet, sinon Doctrine (qui compare les objets par identité) y voit un changement
        if ($label?->value !== $this->label?->value) {
            $this->label = $label;
        }
    }

    public function id(): GradeId
    {
        return $this->id;
    }

    public function child(): Child
    {
        return $this->child;
    }

    public function subject(): GradeSubject
    {
        return $this->subject;
    }

    public function day(): Day
    {
        return Day::fromDate($this->date);
    }

    public function schoolYear(): SchoolYear
    {
        return SchoolYear::containing($this->day());
    }

    public function mark(): Mark
    {
        return Mark::fromDatabase($this->value, $this->outOf, $this->coefficient, $this->classAverage);
    }

    public function label(): ?GradeLabel
    {
        return $this->label;
    }

    private static function isEditableYear(SchoolYear $year): bool
    {
        $current = SchoolYear::current();

        return $year->equals($current) || $year->equals($current->previous());
    }

    private static function editableYearsMessage(): string
    {
        $current = SchoolYear::current();

        return \sprintf('Seules les années scolaires %d et %d se modifient.', $current->previous()->value, $current->value);
    }

    private function moveTo(Day $day): void
    {
        $this->date = $day->toDate();
        $this->schoolYear = SchoolYear::containing($day)->value;
    }

    private function rate(Mark $mark): void
    {
        $this->value = $mark->value;
        $this->outOf = $mark->outOf;
        $this->coefficient = $mark->coefficient;
        $this->classAverage = $mark->classAverage;
    }
}
