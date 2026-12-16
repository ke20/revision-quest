<?php

declare(strict_types=1);

namespace App\Application\Query\Grade;

use App\Domain\Grade\Day;
use App\Domain\Grade\Periods;

final readonly class PeriodsOutput
{
    /**
     * @param list<string> $ends AAAA-MM-JJ
     * @param bool $custom réglées par un parent (sinon celles par défaut)
     */
    public function __construct(
        public string $kind,
        public array $ends,
        public bool $custom,
    ) {
    }

    public static function of(Periods $periods, bool $custom): self
    {
        return new self($periods->kind->value, array_map(static fn (Day $end): string => $end->value, $periods->ends), $custom);
    }
}
