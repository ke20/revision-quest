<?php

declare(strict_types=1);

namespace App\Tests\Unit\Domain;

use App\Domain\Account\Adult;
use App\Domain\Account\PersistentLogin;
use App\Domain\Shared\Email;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Clock\Test\ClockSensitiveTrait;

final class PersistentLoginTest extends TestCase
{
    use ClockSensitiveTrait;

    public function testOnlyTheCurrentTokenIsAccepted(): void
    {
        self::mockTime('2026-12-17 10:00:00');

        $login = PersistentLogin::start(Adult::firstLogin(Email::fromString('parent@example.org')), 'series-hash', 'token-1');

        self::assertTrue($login->accepts('token-1'));
        self::assertFalse($login->accepts('token-2'));
        self::assertEquals(new \DateTimeImmutable('2026-12-17 10:00:00'), $login->lastUsedAt());
    }

    public function testThePreviousTokenIsAcceptedOnlyJustAfterARenewal(): void
    {
        self::mockTime('2026-12-17 10:00:00');
        $login = PersistentLogin::start(Adult::firstLogin(Email::fromString('parent@example.org')), 'series-hash', 'token-1');

        self::mockTime('2026-12-20 18:00:00');
        $login->renew('token-2');

        self::assertSame('token-2', $login->tokenHash());
        self::assertEquals(new \DateTimeImmutable('2026-12-20 18:00:00'), $login->lastUsedAt());
        self::assertTrue($login->accepts('token-2'));
        self::mockTime('2026-12-20 18:01:00');
        self::assertTrue($login->accepts('token-1'));
        self::mockTime('2026-12-20 18:01:01');
        self::assertFalse($login->accepts('token-1'));
        self::assertTrue($login->accepts('token-2'));
    }

    public function testATokenOlderThanThePreviousOneIsRefused(): void
    {
        $login = PersistentLogin::start(Adult::firstLogin(Email::fromString('parent@example.org')), 'series-hash', 'token-1');
        $login->renew('token-2');
        $login->renew('token-3');

        self::assertFalse($login->accepts('token-1'));
        self::assertTrue($login->accepts('token-2'));
    }
}
