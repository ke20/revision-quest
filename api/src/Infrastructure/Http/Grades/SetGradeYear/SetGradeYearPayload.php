<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Grades\SetGradeYear;

use App\Domain\Grade\Day;
use App\Domain\Grade\PeriodKind;
use App\Infrastructure\Http\ValueObject;
use Symfony\Component\Validator\Constraints as Assert;

/**
 * Le découpage de l'année, et les dates de fin (absentes : celles par défaut).
 */
final class SetGradeYearPayload
{
    /** @var list<string>|null */
    #[Assert\Count(max: 3)]
    #[Assert\All([new ValueObject(Day::class)])]
    public ?array $ends = null;

    public function __construct(
        #[Assert\Choice(callback: [self::class, 'kinds'], message: 'Découpage attendu : trimester, semester ou none.')]
        public string $kind,
    ) {
    }

    /**
     * @return list<string>
     */
    public static function kinds(): array
    {
        return array_map(static fn (PeriodKind $kind): string => $kind->value, PeriodKind::cases());
    }
}
