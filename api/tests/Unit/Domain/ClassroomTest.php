<?php

declare(strict_types=1);

namespace App\Tests\Unit\Domain;

use App\Domain\Account\Adult;
use App\Domain\Account\Exception\WrongRoleException;
use App\Domain\Account\Role;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomName;
use App\Domain\Classroom\DisplayName;
use App\Domain\Classroom\Exception\AlreadyInClassroomException;
use App\Domain\Classroom\Exception\ClassroomFullException;
use App\Domain\Classroom\Exception\ClassroomNotFoundException;
use App\Domain\Classroom\Exception\DisplayNameTakenException;
use App\Domain\Classroom\JoinCode;
use App\Domain\Classroom\Subject;
use App\Domain\Family\Avatar;
use App\Domain\Family\Child;
use App\Domain\Family\Exception\PrivacyNotAcceptedException;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Clock\Test\ClockSensitiveTrait;

final class ClassroomTest extends TestCase
{
    use ClockSensitiveTrait;

    public function testAClassroomHasItsTeacherItsSubjectsAndACode(): void
    {
        $teacher = $this->adult('prof@example.org');
        $classroom = Classroom::create($teacher, ClassroomName::fromString('5e B'), [Subject::Anglais, Subject::Espagnol, Subject::Anglais], JoinCode::fromString('K7P2QX'));

        self::assertTrue($classroom->isTaughtBy($teacher->id()));
        self::assertFalse($classroom->isTaughtBy($this->adult('autre@example.org')->id()));
        self::assertSame([Subject::Anglais, Subject::Espagnol], $classroom->subjects());
        self::assertSame('K7P2QX', $classroom->joinCode()->value);
        self::assertSame(0, $classroom->childCount());
        self::assertNull(Classroom::create($teacher, ClassroomName::fromString('CM2'), null, JoinCode::fromString('K7P2QY'))->subjects());
    }

    public function testATeacherAcceptsThePrivacyPolicyFirst(): void
    {
        $this->expectException(PrivacyNotAcceptedException::class);
        Classroom::create(Adult::firstLogin(Email::fromString('prof@example.org')), ClassroomName::fromString('5e B'), null, JoinCode::fromString('K7P2QX'));
    }

    public function testOnlyATeacherAccountCreatesAClassroom(): void
    {
        $this->expectException(WrongRoleException::class);
        Classroom::create($this->adult('parent@example.org', Role::Parent), ClassroomName::fromString('5e B'), null, JoinCode::fromString('K7P2QX'));
    }

    public function testAClassroomHasAtLeastOneSubject(): void
    {
        $this->expectException(\InvalidArgumentException::class);
        Classroom::create($this->adult('prof@example.org'), ClassroomName::fromString('5e B'), [], JoinCode::fromString('K7P2QX'));
    }

    public function testAChildJoinsUnderItsDisplayNameThenLeaves(): void
    {
        self::mockTime('2026-12-14 10:00:00');
        $classroom = $this->classroom();
        $child = $this->child();

        $member = $classroom->addChild($child, DisplayName::fromString('Léo B.'));

        self::assertSame($member, $classroom->member($child->id()));
        self::assertSame('Léo B.', $member->displayName()->value);
        self::assertEquals(new \DateTimeImmutable('2026-12-14 10:00:00'), $member->joinedAt());
        self::assertSame(1, $classroom->childCount());

        self::assertSame($member, $classroom->removeChild($child->id()));
        self::assertNull($classroom->member($child->id()));
        $this->expectException(ClassroomNotFoundException::class);
        $classroom->removeChild($child->id());
    }

    public function testAChildJoinsOnce(): void
    {
        $classroom = $this->classroom();
        $child = $this->child();
        $classroom->addChild($child, DisplayName::fromString('Léo B.'));

        $this->expectException(AlreadyInClassroomException::class);
        $classroom->addChild($child, DisplayName::fromString('Léo'));
    }

    public function testADisplayNameIsUniqueInTheClassroomWhateverTheCase(): void
    {
        $classroom = $this->classroom();
        $classroom->addChild($this->child(), DisplayName::fromString('Léo B.'));

        $this->expectException(DisplayNameTakenException::class);
        $classroom->addChild($this->child(), DisplayName::fromString('LÉO  b.'));
    }

    public function testAClassroomIsFullAtFortyChildren(): void
    {
        $classroom = $this->classroom();
        for ($i = 0; $i < Classroom::MAX_CHILDREN; ++$i) {
            $classroom->addChild($this->child(), DisplayName::fromString('Élève '.$i));
        }

        self::assertTrue($classroom->isFull());
        $this->expectException(ClassroomFullException::class);
        $classroom->addChild($this->child(), DisplayName::fromString('Un de plus'));
    }

    public function testARenamedClassroomKeepsItsSubjectsAndANewCodeReplacesTheOld(): void
    {
        $classroom = $this->classroom();
        $classroom->addChild($this->child(), DisplayName::fromString('Léo B.'));

        $classroom->rename(ClassroomName::fromString('5e B — 2027'));
        $classroom->renewJoinCode(JoinCode::fromString('ABCDEF'));

        self::assertSame('5e B — 2027', $classroom->name()->value);
        self::assertSame([Subject::Anglais], $classroom->subjects());
        self::assertSame('ABCDEF', $classroom->joinCode()->value);
        self::assertSame(1, $classroom->childCount());
    }

    public function testFiveWrongPinsBlockThePupilUntilANewPin(): void
    {
        $classroom = $this->classroom();
        $member = $classroom->addChild($this->child(), DisplayName::fromString('Léo B.'));

        self::assertSame([4, 3, 2, 1], [$member->recordWrongPin(), $member->recordWrongPin(), $member->recordWrongPin(), $member->recordWrongPin()]);
        self::assertFalse($member->isBlocked());
        self::assertSame(0, $member->recordWrongPin());
        self::assertTrue($member->isBlocked());
        // bloqué, les essais ne descendent pas plus bas
        self::assertSame(0, $member->recordWrongPin());

        $member->resetPinFailures();
        self::assertFalse($member->isBlocked());
        self::assertSame(4, $member->recordWrongPin());
    }

    private function classroom(): Classroom
    {
        return Classroom::create($this->adult('prof@example.org'), ClassroomName::fromString('5e B'), [Subject::Anglais], JoinCode::fromString('K7P2QX'));
    }

    private function adult(string $email, Role $role = Role::Teacher): Adult
    {
        $adult = Adult::firstLogin(Email::fromString($email));
        $adult->acceptPrivacy();
        $adult->chooseRole($role, false);

        return $adult;
    }

    private function child(): Child
    {
        return Child::create($this->adult('parent@example.org', Role::Parent), Pseudo::fromString('Léo'), Level::Cm2, Avatar::fromString('🦊'));
    }
}
