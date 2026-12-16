<?php

declare(strict_types=1);

namespace App\Domain\Grade;

use App\Domain\Grade\Exception\InvalidGradeException;

/**
 * Une note sur un barème, avec son coefficient et la moyenne de la classe (facultative, sur le même barème). Toutes
 * les valeurs ont au plus 2 décimales.
 */
final readonly class Mark
{
    public const float MAX_OUT_OF = 100.0;
    public const float MAX_COEFFICIENT = 10.0;
    public const float TWENTY = 20.0;

    private function __construct(
        public float $value,
        public float $outOf,
        public float $coefficient,
        public ?float $classAverage,
    ) {
    }

    /**
     * @throws InvalidGradeException
     */
    public static function of(float $value, float $outOf = self::TWENTY, float $coefficient = 1.0, ?float $classAverage = null): self
    {
        if ($outOf <= 0 || $outOf > self::MAX_OUT_OF || !self::hasTwoDecimalsAtMost($outOf)) {
            throw InvalidGradeException::field('outOf', \sprintf('Le barème est au-dessus de 0, jusqu\'à %d, avec 2 décimales au plus.', (int) self::MAX_OUT_OF));
        }
        if ($value < 0 || $value > $outOf || !self::hasTwoDecimalsAtMost($value)) {
            throw InvalidGradeException::field('value', \sprintf('La note est entre 0 et %s, avec 2 décimales au plus.', self::format($outOf)));
        }
        if ($coefficient <= 0 || $coefficient > self::MAX_COEFFICIENT || !self::hasTwoDecimalsAtMost($coefficient)) {
            throw InvalidGradeException::field('coefficient', \sprintf('Le coefficient est au-dessus de 0, jusqu\'à %d, avec 2 décimales au plus.', (int) self::MAX_COEFFICIENT));
        }
        if (null !== $classAverage && ($classAverage < 0 || $classAverage > $outOf || !self::hasTwoDecimalsAtMost($classAverage))) {
            throw InvalidGradeException::field('classAverage', \sprintf('La moyenne de la classe est entre 0 et %s, avec 2 décimales au plus.', self::format($outOf)));
        }

        return new self($value, $outOf, $coefficient, $classAverage);
    }

    /**
     * Valeurs relues en base, sans revalidation.
     */
    public static function fromDatabase(float $value, float $outOf, float $coefficient, ?float $classAverage): self
    {
        return new self($value, $outOf, $coefficient, $classAverage);
    }

    public function onTwenty(): float
    {
        return $this->value / $this->outOf * self::TWENTY;
    }

    public function classAverageOnTwenty(): ?float
    {
        return null === $this->classAverage ? null : $this->classAverage / $this->outOf * self::TWENTY;
    }

    private static function hasTwoDecimalsAtMost(float $number): bool
    {
        return abs($number * 100 - round($number * 100)) < 1e-6;
    }

    private static function format(float $number): string
    {
        return rtrim(rtrim(number_format($number, 2, ',', ''), '0'), ',');
    }
}
