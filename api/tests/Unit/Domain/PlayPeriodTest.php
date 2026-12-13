<?php

declare(strict_types=1);

namespace App\Tests\Unit\Domain;

use App\Domain\Progress\PlayPeriod;
use PHPUnit\Framework\TestCase;

/**
 * La période du suivi, en jours entiers à Paris.
 */
final class PlayPeriodTest extends TestCase
{
    public function testSevenDaysAreTodayAndTheSixDaysBeforeInParis(): void
    {
        // 10 décembre à 23 h 30 UTC : déjà le 11 à Paris
        $since = PlayPeriod::since(7, new \DateTimeImmutable('2026-12-10 23:30:00', new \DateTimeZone('UTC')));
        self::assertSame('2026-12-05T00:00:00+01:00', $since->format(\DATE_ATOM));
        self::assertSame('2026-11-28T00:00:00+01:00', PlayPeriod::before(7, $since)->format(\DATE_ATOM));
    }

    public function testTheStartStaysAtMidnightAcrossASummerTimeChange(): void
    {
        // passage à l'heure d'été le 29 mars 2026
        $since = PlayPeriod::since(7, new \DateTimeImmutable('2026-04-02 10:00:00', new \DateTimeZone('UTC')));
        self::assertSame('2026-03-27T00:00:00+01:00', $since->format(\DATE_ATOM));
    }
}
