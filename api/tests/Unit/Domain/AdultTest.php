<?php

declare(strict_types=1);

namespace App\Tests\Unit\Domain;

use App\Domain\Account\Adult;
use App\Domain\Account\Exception\RoleLockedException;
use App\Domain\Account\Exception\WrongRoleException;
use App\Domain\Account\Role;
use App\Domain\Family\Exception\PrivacyNotAcceptedException;
use App\Domain\Shared\Email;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Clock\Test\ClockSensitiveTrait;

final class AdultTest extends TestCase
{
    use ClockSensitiveTrait;

    public function testTheAccountIsBornLoggedIn(): void
    {
        self::mockTime('2026-11-26 10:00:00');

        $adult = Adult::firstLogin(Email::fromString('parent@example.org'));

        self::assertEquals(new \DateTimeImmutable('2026-11-26 10:00:00'), $adult->createdAt());
        self::assertEquals($adult->createdAt(), $adult->updatedAt());
        self::assertEquals($adult->createdAt(), $adult->lastLoginAt());
        self::assertSame(1, $adult->loginCount());
        self::assertNull($adult->privacyAcceptedAt());
        self::assertFalse($adult->hasAcceptedPrivacy());
        self::assertNull($adult->role());
    }

    public function testEachLoginIsCounted(): void
    {
        self::mockTime('2026-11-26 10:00:00');
        $adult = Adult::firstLogin(Email::fromString('parent@example.org'));

        self::mockTime('2026-11-27 08:00:00');
        $adult->logIn();

        self::assertSame(2, $adult->loginCount());
        self::assertEquals(new \DateTimeImmutable('2026-11-27 08:00:00'), $adult->lastLoginAt());
        self::assertEquals(new \DateTimeImmutable('2026-11-26 10:00:00'), $adult->createdAt());
    }

    public function testThePrivacyPolicyKeepsItsFirstAcceptance(): void
    {
        $adult = Adult::firstLogin(Email::fromString('parent@example.org'));

        self::mockTime('2026-11-26 10:00:00');
        $adult->acceptPrivacy();
        self::mockTime('2026-11-28 10:00:00');
        $adult->acceptPrivacy();

        self::assertEquals(new \DateTimeImmutable('2026-11-26 10:00:00'), $adult->privacyAcceptedAt());
        self::assertTrue($adult->hasAcceptedPrivacy());
    }

    public function testTheRoleIsChosenAfterThePrivacyPolicy(): void
    {
        $adult = Adult::firstLogin(Email::fromString('prof@example.org'));

        try {
            $adult->chooseRole(Role::Teacher, false);
            self::fail('The privacy policy comes first.');
        } catch (PrivacyNotAcceptedException) {
            self::assertNull($adult->role());
        }

        $adult->acceptPrivacy();
        $adult->chooseRole(Role::Teacher, false);
        self::assertSame(Role::Teacher, $adult->role());
    }

    public function testTheRoleChangesUntilTheAccountIsInUse(): void
    {
        $adult = $this->accepted();
        $adult->chooseRole(Role::Teacher, false);
        $adult->chooseRole(Role::Parent, false);
        self::assertSame(Role::Parent, $adult->role());

        // le même rôle ne change rien, même quand le compte suit déjà un enfant
        $adult->chooseRole(Role::Parent, true);
        self::assertSame(Role::Parent, $adult->role());

        $this->expectException(RoleLockedException::class);
        $adult->chooseRole(Role::Teacher, true);
    }

    public function testAnActionNeedsThePrivacyPolicyThenTheRole(): void
    {
        $adult = Adult::firstLogin(Email::fromString('parent@example.org'));
        try {
            $adult->requireRole(Role::Parent);
            self::fail('The privacy policy comes first.');
        } catch (PrivacyNotAcceptedException) {
        }

        $adult->acceptPrivacy();
        try {
            $adult->requireRole(Role::Parent);
            self::fail('No role chosen yet.');
        } catch (WrongRoleException) {
        }

        $adult->chooseRole(Role::Parent, false);
        $adult->requireRole(Role::Parent);
        $this->expectException(WrongRoleException::class);
        $adult->requireRole(Role::Teacher);
    }

    private function accepted(): Adult
    {
        $adult = Adult::firstLogin(Email::fromString('parent@example.org'));
        $adult->acceptPrivacy();

        return $adult;
    }
}
