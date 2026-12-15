<?php

declare(strict_types=1);

namespace App\Tests\Integration\Classroom;

use App\Application\Bus\Output;
use App\Application\Command\Account\DeleteAccount\DeleteAccountInput;
use App\Application\Command\Classroom\CreateClassroom\CreateClassroomInput;
use App\Application\Command\Classroom\DeleteClassroom\DeleteClassroomInput;
use App\Application\Command\Classroom\JoinClassroom\JoinClassroomInput;
use App\Application\Command\Classroom\LeaveClassroom\LeaveClassroomInput;
use App\Application\Command\Classroom\RemoveClassroomChild\RemoveClassroomChildInput;
use App\Application\Command\Classroom\RenameClassroom\RenameClassroomInput;
use App\Application\Command\Classroom\RenewClassroomJoinCode\RenewClassroomJoinCodeInput;
use App\Application\Command\Family\CreateChild\CreateChildInput;
use App\Application\Query\Account\Export\ExportedClassroomOutput;
use App\Application\Query\Account\Export\ExportInput;
use App\Application\Query\Classroom\ClassroomMemberOutput;
use App\Application\Query\Classroom\ClassroomOutput;
use App\Application\Query\Classroom\GetClassroom\GetClassroomInput;
use App\Application\Query\Classroom\ListClassrooms\ListClassroomsInput;
use App\Application\Query\Classroom\PreviewClassroom\PreviewClassroomInput;
use App\Application\Query\Family\ChildClassroomOutput;
use App\Application\Query\Family\GetChild\GetChildInput;
use App\Domain\Account\Adult;
use App\Domain\Account\AdultId;
use App\Domain\Account\AdultRepository;
use App\Domain\Account\Role;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Classroom\ClassroomName;
use App\Domain\Classroom\DisplayName;
use App\Domain\Classroom\Exception\AlreadyInClassroomException;
use App\Domain\Classroom\Exception\ChildInTooManyClassroomsException;
use App\Domain\Classroom\Exception\ClassroomFullException;
use App\Domain\Classroom\Exception\ClassroomNotFoundException;
use App\Domain\Classroom\Exception\DisplayNameTakenException;
use App\Domain\Classroom\Exception\TooManyClassroomsException;
use App\Domain\Classroom\JoinCode;
use App\Domain\Classroom\Subject;
use App\Domain\Family\Avatar;
use App\Domain\Family\Child;
use App\Domain\Family\ChildId;
use App\Domain\Family\Exception\ChildNotFoundException;
use App\Domain\Family\Exception\PrivacyNotAcceptedException;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email;
use App\Tests\Integration\IntegrationTestCase;
use Symfony\Component\Mime\Email as Message;
use Symfony\Component\Mime\RawMessage;

final class ClassroomsTest extends IntegrationTestCase
{
    public function testATeacherCreatesListsAndRenamesClassrooms(): void
    {
        self::mockTime('2026-12-14 10:00:00');
        $teacher = $this->adult('prof@example.org', Role::Teacher);
        $english = $this->createClassroom($teacher, '5e B — anglais', [Subject::Anglais]);
        self::mockTime('2026-12-14 10:05:00');
        $all = $this->createClassroom($teacher, 'CM2', null);

        $this->commandBus()->dispatch(new RenameClassroomInput($teacher, $english, ClassroomName::fromString('5e B')));

        $classrooms = $this->queryBus()->ask(new ListClassroomsInput($teacher))->classrooms;
        self::assertSame([[$english->value, '5e B', ['anglais'], 0], [$all->value, 'CM2', null, 0]], array_map(static fn (ClassroomOutput $classroom): array => [$classroom->id, $classroom->name, $classroom->subjects, $classroom->childCount], $classrooms));
        self::assertMatchesRegularExpression('/^[A-HJ-NP-Z2-9]{6}$/', $classrooms[0]->joinCode);
        self::assertNotSame($classrooms[0]->joinCode, $classrooms[1]->joinCode);
        self::assertSame([], $this->queryBus()->ask(new ListClassroomsInput($this->adult('autre@example.org')))->classrooms);
    }

    public function testAClassroomOfAnotherAdultIsInvisible(): void
    {
        $classroom = $this->createClassroom($this->adult('prof@example.org', Role::Teacher), '5e B', null);
        $other = $this->adult('autre@example.org');

        foreach ([
            fn (): Output => $this->queryBus()->ask(new GetClassroomInput($other, $classroom)),
            fn (): Output => $this->commandBus()->dispatch(new RenameClassroomInput($other, $classroom, ClassroomName::fromString('Ma classe'))),
            fn (): Output => $this->commandBus()->dispatch(new RenewClassroomJoinCodeInput($other, $classroom)),
            fn (): Output => $this->commandBus()->dispatch(new DeleteClassroomInput($other, $classroom)),
        ] as $call) {
            try {
                $call();
                self::fail('The classroom of another adult is visible.');
            } catch (ClassroomNotFoundException) {
            }
        }
        self::assertCount(1, $this->queryBus()->ask(new ListClassroomsInput($this->adultId('prof@example.org')))->classrooms);
    }

    public function testATeacherHasAtMostThirtyClassrooms(): void
    {
        $teacher = $this->adult('prof@example.org', Role::Teacher);
        for ($i = 0; $i < Classroom::MAX_PER_TEACHER; ++$i) {
            $this->createClassroom($teacher, 'Classe '.$i, null);
        }

        $this->expectException(TooManyClassroomsException::class);
        $this->createClassroom($teacher, 'Une de trop', null);
    }

    public function testATeacherAcceptsThePrivacyPolicyFirst(): void
    {
        $adult = Adult::firstLogin(Email::fromString('prof@example.org'));
        $this->service(AdultRepository::class)->add($adult);
        $this->entityManager()->flush();

        $this->expectException(PrivacyNotAcceptedException::class);
        $this->createClassroom($adult->id(), '5e B', null);
    }

    public function testAParentSeesTheClassroomThenJoinsAndTheOtherParentsAreWarned(): void
    {
        self::mockTime('2026-12-14 10:00:00');
        $teacher = $this->adult('prof@example.org', Role::Teacher);
        $classroom = $this->createClassroom($teacher, '5e B — anglais', [Subject::Anglais, Subject::Espagnol]);
        $code = $this->joinCode($teacher, $classroom);
        $parent = $this->adult('parent@example.org');
        $childId = $this->createChild($parent);
        $this->addGuardian($childId, $this->adult('autre@example.org'));

        $preview = $this->queryBus()->ask(new PreviewClassroomInput($parent, JoinCode::fromString(strtolower($code))));
        self::assertSame(['5e B — anglais', ['anglais', 'espagnol'], 'p•••@example.org', false], [$preview->name, $preview->subjects, $preview->teacherHint, $preview->full]);

        $joined = $this->join($parent, $childId, $code, 'Léo B.');

        self::assertEquals($classroom, $joined);
        self::assertEmailCount(1);
        $email = self::getMailerMessage();
        self::assertInstanceOf(Message::class, $email);
        self::assertEmailAddressContains($email, 'To', 'autre@example.org');
        self::assertEmailTextBodyContains($email, 'p•••@example.org');
        self::assertEmailTextBodyContains($email, '« 5e B — anglais »');
        self::assertEmailTextBodyContains($email, 'Anglais, Espagnol');
        self::assertStringNotContainsString('prof@example.org', (string) $email->getTextBody());

        $classrooms = $this->queryBus()->ask(new GetChildInput($parent, $childId))->classrooms;
        self::assertSame([[$classroom->value, '5e B — anglais', ['anglais', 'espagnol'], 'p•••@example.org', 'Léo B.']], array_map(static fn (ChildClassroomOutput $one): array => [$one->classroomId, $one->name, $one->subjects, $one->teacherHint, $one->displayName], $classrooms));
        self::assertEquals(new \DateTimeImmutable('2026-12-14 10:00:00'), $classrooms[0]->joinedAt);

        $detail = $this->queryBus()->ask(new GetClassroomInput($teacher, $classroom));
        self::assertSame(1, $detail->classroom->childCount);
        self::assertSame([[$childId->value, 'Léo B.', 'cm2']], array_map(static fn (ClassroomMemberOutput $member): array => [$member->childId, $member->displayName, $member->level], $detail->children));
    }

    public function testAnUnknownCodeOrAChildOfAnotherAdultIsNotFound(): void
    {
        $teacher = $this->adult('prof@example.org', Role::Teacher);
        $code = $this->joinCode($teacher, $this->createClassroom($teacher, '5e B', null));
        $parent = $this->adult('parent@example.org');
        $childId = $this->createChild($parent);

        try {
            $this->queryBus()->ask(new PreviewClassroomInput($parent, JoinCode::fromString('ZZZZZZ' === $code ? 'YYYYYY' : 'ZZZZZZ')));
            self::fail('An unknown code shows a classroom.');
        } catch (ClassroomNotFoundException) {
        }
        try {
            $this->join($parent, $childId, 'ZZZZZZ' === $code ? 'YYYYYY' : 'ZZZZZZ', 'Léo');
            self::fail('An unknown code joins a classroom.');
        } catch (ClassroomNotFoundException) {
        }

        $this->expectException(ChildNotFoundException::class);
        $this->join($this->adult('autre@example.org'), $childId, $code, 'Léo');
    }

    public function testAChildJoinsOnceUnderAFreeName(): void
    {
        $teacher = $this->adult('prof@example.org', Role::Teacher);
        $classroom = $this->createClassroom($teacher, '5e B', null);
        $code = $this->joinCode($teacher, $classroom);
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent);
        $this->join($parent, $leo, $code, 'Léo B.');

        try {
            $this->join($parent, $leo, $code, 'Léo');
            self::fail('A child joins twice.');
        } catch (AlreadyInClassroomException) {
        }

        $this->expectException(DisplayNameTakenException::class);
        $this->join($parent, $this->createChild($parent, 'Léon'), $code, '  LÉO b. ');
    }

    public function testAClassroomHasAtMostFortyChildren(): void
    {
        $teacher = $this->adult('prof@example.org', Role::Teacher);
        $classroom = $this->createClassroom($teacher, '5e B', null);
        $code = $this->joinCode($teacher, $classroom);
        for ($i = 0; $i < Classroom::MAX_CHILDREN; ++$i) {
            $parent = $this->adult('parent'.$i.'@example.org');
            $this->join($parent, $this->createChild($parent), $code, 'Élève '.$i);
        }
        self::assertTrue($this->queryBus()->ask(new PreviewClassroomInput($parent, JoinCode::fromString($code)))->full);

        $parent = $this->adult('parent@example.org');
        $this->expectException(ClassroomFullException::class);
        $this->join($parent, $this->createChild($parent), $code, 'Un de plus');
    }

    public function testAChildIsInAtMostTenClassrooms(): void
    {
        $teacher = $this->adult('prof@example.org', Role::Teacher);
        $parent = $this->adult('parent@example.org');
        $childId = $this->createChild($parent);
        for ($i = 0; $i < Classroom::MAX_PER_CHILD; ++$i) {
            $this->join($parent, $childId, $this->joinCode($teacher, $this->createClassroom($teacher, 'Classe '.$i, null)), 'Léo');
        }

        $this->expectException(ChildInTooManyClassroomsException::class);
        $this->join($parent, $childId, $this->joinCode($teacher, $this->createClassroom($teacher, 'Une de trop', null)), 'Léo');
    }

    public function testANewCodeReplacesTheOldOneAndTheChildrenStay(): void
    {
        $teacher = $this->adult('prof@example.org', Role::Teacher);
        $classroom = $this->createClassroom($teacher, '5e B', null);
        $old = $this->joinCode($teacher, $classroom);
        $parent = $this->adult('parent@example.org');
        $this->join($parent, $this->createChild($parent), $old, 'Léo');

        $this->commandBus()->dispatch(new RenewClassroomJoinCodeInput($teacher, $classroom));

        $new = $this->joinCode($teacher, $classroom);
        self::assertNotSame($old, $new);
        self::assertSame(1, $this->queryBus()->ask(new GetClassroomInput($teacher, $classroom))->classroom->childCount);
        $this->join($parent, $this->createChild($parent, 'Zoé'), $new, 'Zoé');
        $this->expectException(ClassroomNotFoundException::class);
        $this->join($parent, $this->createChild($parent, 'Noé'), $old, 'Noé');
    }

    public function testAParentTakesTheChildOutAndTheOtherParentsAreWarned(): void
    {
        $teacher = $this->adult('prof@example.org', Role::Teacher);
        $classroom = $this->createClassroom($teacher, '5e B', null);
        $parent = $this->adult('parent@example.org');
        $childId = $this->createChild($parent);
        $this->join($parent, $childId, $this->joinCode($teacher, $classroom), 'Léo');
        $other = $this->adult('autre@example.org');
        $this->addGuardian($childId, $other);

        $this->commandBus()->dispatch(new LeaveClassroomInput($other, $childId, $classroom));

        self::assertSame([], $this->queryBus()->ask(new GetClassroomInput($teacher, $classroom))->children);
        self::assertSame([], $this->queryBus()->ask(new GetChildInput($parent, $childId))->classrooms);
        // un e-mail pour le rattachement (personne d'autre à prévenir alors), un pour le départ
        self::assertEmailCount(1);
        $email = self::getMailerMessage();
        self::assertInstanceOf(Message::class, $email);
        self::assertEmailAddressContains($email, 'To', 'parent@example.org');
        self::assertEmailTextBodyContains($email, 'a•••@example.org');

        $this->expectException(ClassroomNotFoundException::class);
        $this->commandBus()->dispatch(new LeaveClassroomInput($other, $childId, $classroom));
    }

    public function testTheTeacherRemovesAChildAndItsParentsAreWarned(): void
    {
        $teacher = $this->adult('prof@example.org', Role::Teacher);
        $classroom = $this->createClassroom($teacher, '5e B', null);
        $parent = $this->adult('parent@example.org');
        $childId = $this->createChild($parent);
        $this->join($parent, $childId, $this->joinCode($teacher, $classroom), 'Léo');

        $this->commandBus()->dispatch(new RemoveClassroomChildInput($teacher, $classroom, $childId));

        self::assertSame([], $this->queryBus()->ask(new GetChildInput($parent, $childId))->classrooms);
        self::assertEmailCount(1);
        $email = self::getMailerMessage();
        self::assertInstanceOf(Message::class, $email);
        self::assertEmailAddressContains($email, 'To', 'parent@example.org');
        self::assertEmailTextBodyContains($email, 'p•••@example.org');

        $this->expectException(ClassroomNotFoundException::class);
        $this->commandBus()->dispatch(new RemoveClassroomChildInput($teacher, $classroom, $childId));
    }

    public function testADeletedClassroomWarnsTheParentsOfEachChild(): void
    {
        $teacher = $this->adult('prof@example.org', Role::Teacher);
        $classroom = $this->createClassroom($teacher, '5e B', null);
        $code = $this->joinCode($teacher, $classroom);
        $first = $this->adult('un@example.org');
        $leo = $this->createChild($first);
        $this->join($first, $leo, $code, 'Léo');
        $second = $this->adult('deux@example.org');
        $zoe = $this->createChild($second, 'Zoé');
        $this->join($second, $zoe, $code, 'Zoé');

        $this->commandBus()->dispatch(new DeleteClassroomInput($teacher, $classroom));

        self::assertSame([], $this->queryBus()->ask(new ListClassroomsInput($teacher))->classrooms);
        self::assertSame([], $this->queryBus()->ask(new GetChildInput($first, $leo))->classrooms);
        self::assertEmailCount(2);
        self::assertSame(['un@example.org', 'deux@example.org'], array_map(static fn (RawMessage $email): string => $email instanceof Message ? $email->getTo()[0]->getAddress() : '', self::getMailerMessages()));
    }

    public function testADeletedAccountTakesItsClassroomsAlong(): void
    {
        $teacher = $this->adult('prof@example.org', Role::Teacher);
        $classroom = $this->createClassroom($teacher, '5e B', null);
        $parent = $this->adult('parent@example.org');
        $childId = $this->createChild($parent);
        $this->join($parent, $childId, $this->joinCode($teacher, $classroom), 'Léo');

        $this->commandBus()->dispatch(new DeleteAccountInput($teacher));
        $this->entityManager()->clear();

        self::assertNull($this->entityManager()->find(Classroom::class, $classroom->value));
        self::assertSame([], $this->queryBus()->ask(new GetChildInput($parent, $childId))->classrooms);
        self::assertEmailCount(1);
        $email = self::getMailerMessage();
        self::assertInstanceOf(Message::class, $email);
        self::assertEmailAddressContains($email, 'To', 'parent@example.org');
        self::assertEmailTextBodyContains($email, 'supprimé la classe « 5e B »');
    }

    public function testADeletedChildLeavesItsClassrooms(): void
    {
        $teacher = $this->adult('prof@example.org', Role::Teacher);
        $classroom = $this->createClassroom($teacher, '5e B', null);
        $parent = $this->adult('parent@example.org');
        $this->join($parent, $this->createChild($parent), $this->joinCode($teacher, $classroom), 'Léo');

        $this->commandBus()->dispatch(new DeleteAccountInput($parent));
        $this->entityManager()->clear();

        self::assertSame([], $this->queryBus()->ask(new GetClassroomInput($teacher, $classroom))->children);
    }

    public function testTheExportListsTheClassroomsOfTheAdultAndOfItsChildren(): void
    {
        $teacher = $this->adult('prof@example.org', Role::Teacher);
        $classroom = $this->createClassroom($teacher, '5e B', [Subject::Maths]);
        $parent = $this->adult('parent@example.org');
        $this->join($parent, $this->createChild($parent, 'Noé'), $this->joinCode($teacher, $classroom), 'Noé');

        $export = $this->queryBus()->ask(new ExportInput($teacher));
        self::assertSame([[$classroom->value, ['maths'], 1, []]], array_map(static fn (ExportedClassroomOutput $one): array => [$one->classroom->id, $one->classroom->subjects, $one->classroom->childCount, $one->posts], $export->classrooms));
        self::assertSame([], $export->children);

        $export = $this->queryBus()->ask(new ExportInput($parent));
        self::assertSame([], $export->classrooms);
        self::assertSame(['Noé'], array_map(static fn (ChildClassroomOutput $one): string => $one->displayName, $export->children[0]->child->classrooms));
    }

    /**
     * @param list<Subject>|null $subjects
     */
    private function createClassroom(AdultId $teacher, string $name, ?array $subjects): ClassroomId
    {
        return $this->commandBus()->dispatch(new CreateClassroomInput($teacher, ClassroomName::fromString($name), $subjects))->classroomId;
    }

    private function joinCode(AdultId $teacher, ClassroomId $classroom): string
    {
        return $this->queryBus()->ask(new GetClassroomInput($teacher, $classroom))->classroom->joinCode;
    }

    private function join(AdultId $parent, ChildId $childId, string $code, string $displayName): ClassroomId
    {
        return $this->commandBus()->dispatch(new JoinClassroomInput($parent, $childId, JoinCode::fromString($code), DisplayName::fromString($displayName)))->classroomId;
    }

    private function createChild(AdultId $parent, string $pseudo = 'Léo'): ChildId
    {
        return $this->commandBus()->dispatch(new CreateChildInput($parent, Pseudo::fromString($pseudo), Level::fromString('cm2'), Avatar::fromString('🦊')))->childId;
    }

    /**
     * Un autre parent, comme après une invitation acceptée.
     */
    private function addGuardian(ChildId $childId, AdultId $adultId): void
    {
        $child = $this->entityManager()->find(Child::class, $childId->value) ?? self::fail('No child.');
        $child->addGuardian($this->entityManager()->find(Adult::class, $adultId->value) ?? self::fail('No adult.'));
        $this->entityManager()->flush();
    }

    private function adultId(string $email): AdultId
    {
        return ($this->service(AdultRepository::class)->findByEmail(Email::fromString($email)) ?? self::fail('No adult.'))->id();
    }
}
