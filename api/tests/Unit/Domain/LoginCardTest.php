<?php

declare(strict_types=1);

namespace App\Tests\Unit\Domain;

use App\Domain\Account\Adult;
use App\Domain\Account\Role;
use App\Domain\Device\LoginCard;
use App\Domain\Device\PairingCode;
use App\Domain\Family\Avatar;
use App\Domain\Family\Child;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Clock\Test\ClockSensitiveTrait;

/**
 * La carte de connexion et le code de liaison d'un parent.
 */
final class LoginCardTest extends TestCase
{
    use ClockSensitiveTrait;

    public function testAPairingCodeLastsTenMinutes(): void
    {
        self::mockTime('2026-12-06 10:00:00');
        $code = PairingCode::issue($this->child('Léo'), str_repeat('b', 64));

        self::assertEquals(new \DateTimeImmutable('2026-12-06 10:10:00'), $code->expiresAt());
        self::mockTime('2026-12-06 10:09:59');
        self::assertFalse($code->isExpired());
        self::mockTime('2026-12-06 10:10:00');
        self::assertTrue($code->isExpired());
    }

    public function testWrongPinsWithACardAreCounted(): void
    {
        $card = LoginCard::issue($this->child('Léo'), str_repeat('c', 64), str_repeat('d', 64));

        self::assertSame([4, 3], [$card->recordFailedPinAttempt(), $card->recordFailedPinAttempt()]);
        $card->recordSuccess();
        self::assertSame(4, $card->recordFailedPinAttempt());
        $card->renew(str_repeat('e', 64), str_repeat('f', 64));
        self::assertSame(LoginCard::MAX_PIN_ATTEMPTS - 1, $card->recordFailedPinAttempt());
    }

    public function testALoginCardIsRenewed(): void
    {
        self::mockTime('2026-12-06 10:00:00');
        $card = LoginCard::issue($this->child('Léo'), str_repeat('c', 64), str_repeat('d', 64));
        self::assertEquals(new \DateTimeImmutable('2026-12-06 10:00:00'), $card->issuedAt());

        self::mockTime('2026-12-07 08:00:00');
        $card->renew(str_repeat('e', 64), str_repeat('f', 64));

        self::assertEquals(new \DateTimeImmutable('2026-12-07 08:00:00'), $card->issuedAt());
        self::assertEquals(new \DateTimeImmutable('2026-12-06 10:00:00'), $card->createdAt());
    }

    private function child(string $pseudo, ?Adult $parent = null): Child
    {
        return Child::create($parent ?? $this->adult('parent@example.org'), Pseudo::fromString($pseudo), Level::fromString('cm2'), Avatar::fromString('🦊'));
    }

    private function adult(string $email): Adult
    {
        $adult = Adult::firstLogin(Email::fromString($email));
        $adult->acceptPrivacy();
        $adult->chooseRole(Role::Parent, false);

        return $adult;
    }
}
