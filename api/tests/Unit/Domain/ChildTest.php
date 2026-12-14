<?php

declare(strict_types=1);

namespace App\Tests\Unit\Domain;

use App\Domain\Account\Adult;
use App\Domain\Account\Exception\WrongRoleException;
use App\Domain\Account\Role;
use App\Domain\Family\Avatar;
use App\Domain\Family\Child;
use App\Domain\Family\DeletionOutcome;
use App\Domain\Family\DeletionRequest;
use App\Domain\Family\Exception\LastGuardianException;
use App\Domain\Family\Exception\PrivacyNotAcceptedException;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Clock\Test\ClockSensitiveTrait;

final class ChildTest extends TestCase
{
    use ClockSensitiveTrait;

    public function testTheCreatorIsTheFirstGuardian(): void
    {
        self::mockTime('2026-12-01 10:00:00');
        $parent = $this->adult('parent@example.org');

        $child = $this->child($parent);

        self::assertSame('Léo', $child->pseudo()->value);
        self::assertSame('cm2', $child->level()->value);
        self::assertSame('🦊', $child->avatar()->value);
        self::assertEquals(new \DateTimeImmutable('2026-12-01 10:00:00'), $child->createdAt());
        self::assertEquals($child->createdAt(), $child->updatedAt());
        self::assertCount(1, $child->guardians());
        self::assertSame($parent, $child->guardians()[0]->adult());
        self::assertEquals($child->createdAt(), $child->guardians()[0]->since());
        self::assertTrue($child->isOnlyGuardian($parent->id()));
        self::assertNull($child->pendingDeletion());
    }

    public function testAGuardianMustHaveAcceptedThePrivacyPolicy(): void
    {
        $this->expectException(PrivacyNotAcceptedException::class);
        Child::create(Adult::firstLogin(Email::fromString('parent@example.org')), Pseudo::fromString('Léo'), Level::fromString('cm2'), Avatar::fromString('🦊'));
    }

    public function testAGuardianHasAParentAccount(): void
    {
        $teacher = Adult::firstLogin(Email::fromString('prof@example.org'));
        $teacher->acceptPrivacy();
        $teacher->chooseRole(Role::Teacher, false);
        $child = $this->child($this->adult('parent@example.org'));

        $this->expectException(WrongRoleException::class);
        $child->addGuardian($teacher);
    }

    public function testAGuardianIsAddedOnce(): void
    {
        $parent = $this->adult('parent@example.org');
        $other = $this->adult('autre@example.org');
        $child = $this->child($parent);

        $child->addGuardian($other);
        $child->addGuardian($other);

        self::assertCount(2, $child->guardians());
        self::assertTrue($child->isGuardian($other->id()));
        self::assertFalse($child->isOnlyGuardian($parent->id()));
    }

    public function testChangeOnlyTheGivenFields(): void
    {
        $child = $this->child($this->adult('parent@example.org'));

        $child->change(level: Level::fromString('6e'));

        self::assertSame('Léo', $child->pseudo()->value);
        self::assertSame('6e', $child->level()->value);
        self::assertSame('🦊', $child->avatar()->value);
    }

    public function testADeletionRequestLeavesTheOtherGuardiansFourteenDays(): void
    {
        $parent = $this->adult('parent@example.org');
        $other = $this->adult('autre@example.org');
        $child = $this->child($parent);
        $child->addGuardian($other);

        self::mockTime('2026-12-01 10:00:00');
        self::assertSame(DeletionOutcome::Requested, $child->requestDeletion($parent->id()));
        // une demande déjà en cours est gardée
        self::mockTime('2026-12-02 10:00:00');
        self::assertSame(DeletionOutcome::AlreadyRequested, $child->requestDeletion($other->id()));

        $request = $child->pendingDeletion() ?? self::fail('No request.');
        self::assertTrue($parent->id()->equals($request->requestedBy));
        self::assertEquals(new \DateTimeImmutable('2026-12-01 10:00:00'), $request->requestedAt);
        self::assertEquals(new \DateTimeImmutable('2026-12-15 10:00:00'), $request->deleteAt());
        self::assertEquals(new \DateTimeImmutable('2026-12-01 10:00:00'), DeletionRequest::dueIfRequestedBefore($request->deleteAt()));

        $child->cancelDeletion();
        self::assertNull($child->pendingDeletion());
    }

    public function testTheOnlyGuardianDeletesAtOnce(): void
    {
        $parent = $this->adult('parent@example.org');
        $child = $this->child($parent);

        self::assertSame(DeletionOutcome::Immediate, $child->requestDeletion($parent->id()));
        self::assertNull($child->pendingDeletion());
    }

    public function testOnlyAGuardianCanRequestTheDeletion(): void
    {
        $child = $this->child($this->adult('parent@example.org'));

        $this->expectException(\LogicException::class);
        $child->requestDeletion($this->adult('autre@example.org')->id());
    }

    public function testTheOtherGuardians(): void
    {
        $parent = $this->adult('parent@example.org');
        $other = $this->adult('autre@example.org');
        $child = $this->child($parent);
        $child->addGuardian($other);

        self::assertSame([$other], $child->otherGuardians($parent->id()));
        self::assertSame([$parent], $child->otherGuardians($other->id()));
    }

    public function testTheLastGuardianCannotLeave(): void
    {
        $parent = $this->adult('parent@example.org');
        $child = $this->child($parent);

        $this->expectException(LastGuardianException::class);
        $child->removeGuardian($parent->id());
    }

    public function testAGuardianWhoLeavesTakesTheirDeletionRequestAway(): void
    {
        $parent = $this->adult('parent@example.org');
        $other = $this->adult('autre@example.org');
        $child = $this->child($parent);
        $child->addGuardian($other);
        $child->requestDeletion($other->id());

        $child->removeGuardian($other->id());

        self::assertFalse($child->isGuardian($other->id()));
        self::assertTrue($child->isOnlyGuardian($parent->id()));
        self::assertNull($child->pendingDeletion());
    }

    public function testTheDeletionRequestOfAnotherGuardianStaysWhenOneLeaves(): void
    {
        $parent = $this->adult('parent@example.org');
        $other = $this->adult('autre@example.org');
        $child = $this->child($parent);
        $child->addGuardian($other);
        $child->requestDeletion($parent->id());

        $child->removeGuardian($other->id());

        self::assertNotNull($child->pendingDeletion());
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
