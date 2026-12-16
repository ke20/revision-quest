<?php

declare(strict_types=1);

namespace App\Domain\Grade;

use App\Domain\Grade\Exception\InvalidGradeException;

/**
 * Les périodes d'une année scolaire : un découpage et le dernier jour de chaque période. Une note est dans la première
 * période qui finit le jour de la note ou après ; une note après la dernière fin est dans la dernière période.
 */
final readonly class Periods
{
    /**
     * @param list<Day> $ends
     */
    private function __construct(
        public PeriodKind $kind,
        public array $ends,
    ) {
    }

    /**
     * Les périodes d'une année que le parent n'a pas réglée : des trimestres aux dates par défaut.
     */
    public static function byDefault(SchoolYear $year, PeriodKind $kind = PeriodKind::Trimester): self
    {
        return new self($kind, $kind->defaultEnds($year));
    }

    /**
     * Les périodes choisies par un parent ; sans dates, celles par défaut du découpage.
     *
     * @param list<Day>|null $ends
     *
     * @throws InvalidGradeException une date par période, dans l'ordre, toutes dans l'année
     */
    public static function of(SchoolYear $year, PeriodKind $kind, ?array $ends = null): self
    {
        if (null === $ends) {
            return self::byDefault($year, $kind);
        }
        if (\count($ends) !== $kind->endCount()) {
            throw InvalidGradeException::field('ends', \sprintf('Ce découpage demande %d dates de fin.', $kind->endCount()));
        }
        $previous = null;
        foreach ($ends as $end) {
            if (!$year->contains($end)) {
                throw InvalidGradeException::field('ends', \sprintf('Les dates de fin sont entre le %s et le %s.', $year->first(), $year->last()));
            }
            if ($previous instanceof Day && !$end->isAfter($previous)) {
                throw InvalidGradeException::field('ends', 'Les dates de fin vont de la plus ancienne à la plus récente.');
            }
            $previous = $end;
        }

        return new self($kind, $ends);
    }

    /**
     * Valeurs relues en base, sans revalidation.
     *
     * @param list<Day> $ends
     */
    public static function fromDatabase(PeriodKind $kind, array $ends): self
    {
        return new self($kind, $ends);
    }

    public function count(): int
    {
        return $this->kind->periodCount();
    }

    /**
     * Le numéro de la période de ce jour (1 pour la première).
     */
    public function periodOf(Day $day): int
    {
        foreach ($this->ends as $index => $end) {
            if (!$day->isAfter($end)) {
                return $index + 1;
            }
        }

        return $this->count();
    }
}
