<?php

declare(strict_types=1);

namespace App\Domain\Grade;

use App\Domain\Shared\StringValue;
use Symfony\Component\Clock\Clock;

/**
 * Un jour du calendrier (AAAA-MM-JJ), sans heure. Deux jours se comparent par leur texte.
 */
final readonly class Day implements StringValue, \Stringable
{
    /** Le fuseau du jour d'aujourd'hui : celui des familles. */
    public const string TIMEZONE = 'Europe/Paris';

    private function __construct(
        public string $value,
    ) {
    }

    public static function fromString(string $value): self
    {
        $date = \DateTimeImmutable::createFromFormat('!Y-m-d', $value);
        if (!$date instanceof \DateTimeImmutable || $date->format('Y-m-d') !== $value) {
            throw new \InvalidArgumentException('Date attendue au format AAAA-MM-JJ (2026-10-12).');
        }

        return new self($value);
    }

    public static function fromDate(\DateTimeImmutable $date): self
    {
        return new self($date->format('Y-m-d'));
    }

    /**
     * Aujourd'hui, à Paris.
     */
    public static function today(): self
    {
        return self::fromDate(Clock::get()->now()->setTimezone(new \DateTimeZone(self::TIMEZONE)));
    }

    /**
     * Ce jour à minuit, en UTC (colonne `date` de la base).
     */
    public function toDate(): \DateTimeImmutable
    {
        return new \DateTimeImmutable($this->value, new \DateTimeZone('UTC'));
    }

    public function year(): int
    {
        return (int) substr($this->value, 0, 4);
    }

    public function month(): int
    {
        return (int) substr($this->value, 5, 2);
    }

    public function isBefore(self $other): bool
    {
        return $this->value < $other->value;
    }

    public function isAfter(self $other): bool
    {
        return $this->value > $other->value;
    }

    public function equals(self $other): bool
    {
        return $this->value === $other->value;
    }

    public function __toString(): string
    {
        return $this->value;
    }
}
