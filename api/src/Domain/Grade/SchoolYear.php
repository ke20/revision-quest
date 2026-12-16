<?php

declare(strict_types=1);

namespace App\Domain\Grade;

/**
 * Une année scolaire, du 1er septembre au 31 août, désignée par son année de début (2026 : 2026-2027).
 */
final readonly class SchoolYear
{
    public const int FIRST = 2000;
    public const int LAST = 2100;

    private function __construct(
        public int $value,
    ) {
    }

    /**
     * @throws \InvalidArgumentException hors de FIRST à LAST
     */
    public static function of(int $value): self
    {
        if ($value < self::FIRST || $value > self::LAST) {
            throw new \InvalidArgumentException(\sprintf('Année scolaire entre %d et %d.', self::FIRST, self::LAST));
        }

        return new self($value);
    }

    public static function containing(Day $day): self
    {
        return new self($day->month() >= 9 ? $day->year() : $day->year() - 1);
    }

    /**
     * L'année scolaire d'aujourd'hui (à Paris).
     */
    public static function current(): self
    {
        return self::containing(Day::today());
    }

    public function first(): Day
    {
        return $this->day($this->value, 9, 1);
    }

    public function last(): Day
    {
        return $this->day($this->value + 1, 8, 31);
    }

    public function contains(Day $day): bool
    {
        return !$day->isBefore($this->first()) && !$day->isAfter($this->last());
    }

    public function previous(): self
    {
        return new self($this->value - 1);
    }

    public function equals(self $other): bool
    {
        return $this->value === $other->value;
    }

    /**
     * Un jour de cette année scolaire : $year est l'année civile.
     */
    public function day(int $year, int $month, int $day): Day
    {
        return Day::fromString(\sprintf('%04d-%02d-%02d', $year, $month, $day));
    }
}
