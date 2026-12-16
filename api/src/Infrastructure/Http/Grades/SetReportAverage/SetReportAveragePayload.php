<?php

declare(strict_types=1);

namespace App\Infrastructure\Http\Grades\SetReportAverage;

/**
 * La moyenne du bulletin et celle de la classe (facultative), sur 20.
 */
final class SetReportAveragePayload
{
    public ?float $classAverage = null;

    public function __construct(
        public float $value,
    ) {
    }
}
