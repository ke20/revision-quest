<?php

declare(strict_types=1);

namespace App\Tests\Unit\Domain;

use App\Domain\Account\Adult;
use App\Domain\Account\Role;
use App\Domain\Family\Avatar;
use App\Domain\Family\Child;
use App\Domain\Family\Invitation;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Clock\Test\ClockSensitiveTrait;

final class InvitationTest extends TestCase
{
    use ClockSensitiveTrait;

    public function testAnInvitationLastsSevenDaysForOneAddress(): void
    {
        self::mockTime('2026-12-01 10:00:00');
        $parent = $this->adult('parent@example.org');
        $invitation = Invitation::send($this->child($parent), Email::fromString('Mamie@Example.org'), $parent);

        self::assertEquals(new \DateTimeImmutable('2026-12-08 10:00:00'), $invitation->expiresAt());
        self::assertTrue($invitation->isFor(Email::fromString('mamie@example.org')));
        self::assertFalse($invitation->isFor(Email::fromString('autre@example.org')));
        self::assertSame('m•••@example.org', $invitation->email()->hint());

        self::mockTime('2026-12-08 09:59:59');
        self::assertFalse($invitation->isExpired());
        self::mockTime('2026-12-08 10:00:00');
        self::assertTrue($invitation->isExpired());
    }

    public function testARenewedInvitationLastsSevenDaysMoreForTheParentWhoSendsIt(): void
    {
        self::mockTime('2026-12-01 10:00:00');
        $parent = $this->adult('parent@example.org');
        $other = $this->adult('autre@example.org');
        $invitation = Invitation::send($this->child($parent), Email::fromString('mamie@example.org'), $parent);

        self::mockTime('2026-12-05 12:00:00');
        $invitation->renew($other);

        self::assertEquals(new \DateTimeImmutable('2026-12-12 12:00:00'), $invitation->expiresAt());
        self::assertSame($other, $invitation->invitedBy());
    }

    private function adult(string $email): Adult
    {
        $adult = Adult::firstLogin(Email::fromString($email));
        $adult->acceptPrivacy();
        $adult->chooseRole(Role::Parent, false);

        return $adult;
    }

    private function child(Adult $parent): Child
    {
        return Child::create($parent, Pseudo::fromString('Léo'), Level::fromString('cm2'), Avatar::fromString('🦊'));
    }
}
