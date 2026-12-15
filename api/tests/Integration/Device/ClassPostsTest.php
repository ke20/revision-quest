<?php

declare(strict_types=1);

namespace App\Tests\Integration\Device;

use App\Application\Bus\Output;
use App\Application\Command\Classroom\CreateClassroom\CreateClassroomInput;
use App\Application\Command\Classroom\DeleteClassroom\DeleteClassroomInput;
use App\Application\Command\Classroom\JoinClassroom\JoinClassroomInput;
use App\Application\Command\Classroom\LeaveClassroom\LeaveClassroomInput;
use App\Application\Command\Classroom\RemoveClassroomChild\RemoveClassroomChildInput;
use App\Application\Command\Classroom\RemoveClassroomPost\RemoveClassroomPostInput;
use App\Application\Command\Classroom\SetClassroomChildPin\SetClassroomChildPinInput;
use App\Application\Command\Device\CreateClassPostCode\CreateClassPostCodeInput;
use App\Application\Command\Device\CreatePairingCode\CreatePairingCodeInput;
use App\Application\Command\Device\LockDevice\LockDeviceInput;
use App\Application\Command\Device\PairDevice\PairDeviceInput;
use App\Application\Command\Device\PrepareClassPost\PrepareClassPostInput;
use App\Application\Command\Device\PrepareClassPost\PrepareClassPostOutput;
use App\Application\Command\Device\UnlockClassPupil\UnlockClassPupilInput;
use App\Application\Command\Device\UnlockDeviceChild\UnlockDeviceChildInput;
use App\Application\Command\Family\CreateChild\CreateChildInput;
use App\Application\Command\Family\SetChildPin\SetChildPinInput;
use App\Application\Query\Classroom\ClassroomMemberOutput;
use App\Application\Query\Classroom\GetClassroom\GetClassroomInput;
use App\Application\Query\Classroom\ListClassroomPosts\ClassroomPostOutput;
use App\Application\Query\Classroom\ListClassroomPosts\ListClassroomPostsInput;
use App\Application\Query\Device\DeviceChildOutput;
use App\Application\Query\Device\ListDeviceChildren\ListDeviceChildrenInput;
use App\Application\Query\Device\ListDeviceClassrooms\DeviceClassroomOutput;
use App\Application\Query\Device\ListDeviceClassrooms\ListDeviceClassroomsInput;
use App\Application\Query\Family\GetChild\GetChildInput;
use App\Domain\Account\AdultId;
use App\Domain\Account\Role;
use App\Domain\Classroom\ClassroomId;
use App\Domain\Classroom\ClassroomName;
use App\Domain\Classroom\DisplayName;
use App\Domain\Classroom\Exception\ClassroomNotFoundException;
use App\Domain\Classroom\Exception\PupilBlockedException;
use App\Domain\Classroom\JoinCode;
use App\Domain\Device\Device;
use App\Domain\Device\DeviceId;
use App\Domain\Device\DeviceLabel;
use App\Domain\Device\Exception\DeviceNotFoundException;
use App\Domain\Device\Exception\FamilyDeviceException;
use App\Domain\Device\Exception\PairingNotFoundException;
use App\Domain\Device\Exception\UnknownDeviceException;
use App\Domain\Family\Avatar;
use App\Domain\Family\ChildId;
use App\Domain\Family\Exception\PinNotSetException;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Tests\Integration\IntegrationTestCase;
use Symfony\Component\Mime\Email as Message;

/**
 * Les postes de classe (étape 8c) : un enseignant prépare un ordinateur de l'école pour sa classe ; l'élève y ouvre
 * sa partie par la liste de la classe et son code.
 */
final class ClassPostsTest extends IntegrationTestCase
{
    public function testATeacherPreparesANewPostThenAddsAnotherClassroom(): void
    {
        self::mockTime('2026-12-15 08:00:00');
        $teacher = $this->adult('prof@example.org', Role::Teacher);
        $cm2 = $this->createClassroom($teacher, 'CM2 B');
        $english = $this->createClassroom($teacher, 'Atelier anglais');

        $post = $this->prepare($teacher, $cm2);
        $again = $this->commandBus()->dispatch(new PrepareClassPostInput($this->postCode($teacher, $english), $post->deviceKey));
        // la même classe une seconde fois : rien ne change
        $this->commandBus()->dispatch(new PrepareClassPostInput($this->postCode($teacher, $cm2), $post->deviceKey));

        self::assertEquals($post->deviceId, $again->deviceId);
        self::assertSame($post->deviceKey, $again->deviceKey);
        $device = $this->device($post->deviceId);
        self::assertTrue($device->isShared());
        self::assertSame('Poste du 15/12/2026', $device->label()->value);
        $classrooms = $this->queryBus()->ask(new ListDeviceClassroomsInput($post->deviceKey))->classrooms;
        self::assertSame(['Atelier anglais', 'CM2 B'], array_map(static fn (DeviceClassroomOutput $one): string => $one->name, $classrooms));
        $posts = $this->queryBus()->ask(new ListClassroomPostsInput($teacher, $cm2))->posts;
        self::assertSame([[$post->deviceId->value, 'Poste du 15/12/2026', null]], array_map(static fn (ClassroomPostOutput $one): array => [$one->deviceId, $one->label, $one->lastUsedAt], $posts));
    }

    public function testAPostCodeServesOnceAndOnlyTenMinutes(): void
    {
        self::mockTime('2026-12-15 08:00:00');
        $teacher = $this->adult('prof@example.org', Role::Teacher);
        $cm2 = $this->createClassroom($teacher, 'CM2 B');
        $code = $this->postCode($teacher, $cm2);
        $this->commandBus()->dispatch(new PrepareClassPostInput(strtolower(substr($code, 0, 4).'-'.substr($code, 4))));

        try {
            $this->commandBus()->dispatch(new PrepareClassPostInput($code));
            self::fail('A post code serves once.');
        } catch (PairingNotFoundException) {
        }

        $late = $this->postCode($teacher, $cm2);
        self::mockTime('2026-12-15 08:10:00');
        $this->expectException(PairingNotFoundException::class);
        $this->commandBus()->dispatch(new PrepareClassPostInput($late));
    }

    public function testAFamilyDeviceIsNotAClassPostButAnEmptyOneIsReplaced(): void
    {
        $teacher = $this->adult('prof@example.org', Role::Teacher);
        $cm2 = $this->createClassroom($teacher, 'CM2 B');
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $home = $this->commandBus()->dispatch(PairDeviceInput::withPairingCode($this->commandBus()->dispatch(new CreatePairingCodeInput($parent, $leo))->code))->paired;
        self::assertNotNull($home);
        $code = $this->postCode($teacher, $cm2);

        try {
            $this->commandBus()->dispatch(new PrepareClassPostInput($code, $home->deviceKey));
            self::fail('A family device is not a class post.');
        } catch (FamilyDeviceException) {
        }

        // le code n'a pas servi : il prépare un autre ordinateur ; un appareil familial vide est remplacé
        $this->device($home->deviceId)->unlink($leo);
        $this->entityManager()->flush();
        $post = $this->commandBus()->dispatch(new PrepareClassPostInput($code, $home->deviceKey, DeviceLabel::fromString('Salle info 3')));
        self::assertNotEquals($home->deviceId, $post->deviceId);
        self::assertNull($this->entityManager()->find(Device::class, $home->deviceId->value));
        self::assertSame('Salle info 3', $this->device($post->deviceId)->label()->value);
    }

    public function testAPupilOpensTheirGameWithTheirPin(): void
    {
        [$teacher, $parent, $cm2, $leo] = $this->classroomWithLeo();
        $post = $this->prepare($teacher, $cm2);

        $pupils = $this->queryBus()->ask(new ListDeviceClassroomsInput($post->deviceKey))->classrooms[0]->pupils;
        self::assertSame([[$leo->value, 'Léo B.', true, 'digits', false]], array_map(static fn (ClassroomMemberOutput $pupil): array => [$pupil->childId, $pupil->displayName, $pupil->hasPin, $pupil->pinKind, $pupil->blocked], $pupils));

        $unlocked = $this->commandBus()->dispatch(new UnlockClassPupilInput($post->deviceKey, $cm2, $leo, '2580'));

        self::assertEquals($post->deviceId, $unlocked->deviceId);
        $children = $this->queryBus()->ask(new ListDeviceChildrenInput($post->deviceKey))->children;
        self::assertSame([[$leo->value, true, $cm2->value]], array_map(static fn (DeviceChildOutput $child): array => [$child->id, $child->unlocked, $child->classroomId], $children));
        self::assertNotNull($this->queryBus()->ask(new ListClassroomPostsInput($teacher, $cm2))->posts[0]->lastUsedAt);
    }

    public function testFiveWrongPinsBlockThePupilAndWarnTheParents(): void
    {
        [$teacher, $parent, $cm2, $leo] = $this->classroomWithLeo();
        $post = $this->prepare($teacher, $cm2);

        $left = [];
        for ($i = 0; $i < 5; ++$i) {
            $left[] = $this->commandBus()->dispatch(new UnlockClassPupilInput($post->deviceKey, $cm2, $leo, '1357'))->attemptsLeft;
        }

        self::assertSame([4, 3, 2, 1, 0], $left);
        self::assertEmailCount(1);
        $email = self::getMailerMessage();
        self::assertInstanceOf(Message::class, $email);
        self::assertEmailAddressContains($email, 'To', 'parent@example.org');
        self::assertEmailTextBodyContains($email, '« CM2 B »');
        self::assertTrue($this->queryBus()->ask(new GetChildInput($parent, $leo))->classrooms[0]->blocked);
        self::assertTrue($this->queryBus()->ask(new GetClassroomInput($teacher, $cm2))->children[0]->blocked);

        // bloqué, même avec le bon code
        $this->expectException(PupilBlockedException::class);
        $this->commandBus()->dispatch(new UnlockClassPupilInput($post->deviceKey, $cm2, $leo, '2580'));
    }

    public function testThePinsOfAPupilLinkedByTheClassroomAreCountedByTheClassroom(): void
    {
        [$teacher, , $cm2, $leo] = $this->classroomWithLeo();
        $post = $this->prepare($teacher, $cm2);
        $this->commandBus()->dispatch(new UnlockClassPupilInput($post->deviceKey, $cm2, $leo, '2580'));

        // par l'écran des profils : les essais comptent pour la classe, le profil reste sur le poste
        $left = [];
        for ($i = 0; $i < 5; ++$i) {
            $left[] = $this->commandBus()->dispatch(new UnlockDeviceChildInput($post->deviceKey, $leo, '1357'))->attemptsLeft;
        }

        self::assertSame([4, 3, 2, 1, 0], $left);
        self::assertTrue($this->device($post->deviceId)->isLinkedTo($leo));
        $this->expectException(PupilBlockedException::class);
        $this->commandBus()->dispatch(new UnlockDeviceChildInput($post->deviceKey, $leo, '2580'));
    }

    public function testAPupilLinkedByTheirCardToAClassPostIsCountedByTheClassroom(): void
    {
        [$teacher, $parent, $cm2, $leo] = $this->classroomWithLeo();
        // le CDI : un poste partagé où Léo est relié par le code d'un parent, préparé ensuite pour CM2 B
        $cdi = $this->commandBus()->dispatch(PairDeviceInput::withPairingCode($this->commandBus()->dispatch(new CreatePairingCodeInput($parent, $leo))->code, shared: true))->paired;
        self::assertNotNull($cdi);
        $this->commandBus()->dispatch(new PrepareClassPostInput($this->postCode($teacher, $cm2), $cdi->deviceKey));
        $this->commandBus()->dispatch(new LockDeviceInput($cdi->deviceKey));

        // par sa tuile (lien de carte, sans classe) : les essais comptent pour la classe du poste
        $left = [];
        for ($i = 0; $i < 5; ++$i) {
            $left[] = $this->commandBus()->dispatch(new UnlockDeviceChildInput($cdi->deviceKey, $leo, '1357'))->attemptsLeft;
        }

        self::assertSame([4, 3, 2, 1, 0], $left);
        self::assertTrue($this->device($cdi->deviceId)->isLinkedTo($leo));
        self::assertTrue($this->queryBus()->ask(new GetClassroomInput($teacher, $cm2))->children[0]->blocked);
        $this->expectException(PupilBlockedException::class);
        $this->commandBus()->dispatch(new UnlockDeviceChildInput($cdi->deviceKey, $leo, '2580'));
    }

    public function testOnAPostCarryingTwoOfTheirClassroomsAPupilHasFiveAttemptsPerClassroom(): void
    {
        [$teacher, $parent, $cm2, $leo] = $this->classroomWithLeo();
        $english = $this->createClassroom($teacher, 'CM2 B — anglais');
        $this->join($parent, $leo, $english, 'Léo B.', $teacher);
        $post = $this->prepare($teacher, $cm2);
        $this->commandBus()->dispatch(new PrepareClassPostInput($this->postCode($teacher, $english), $post->deviceKey));
        // Léo a déjà joué ici par CM2 B : sa tuile existe sur le poste
        $this->commandBus()->dispatch(new UnlockClassPupilInput($post->deviceKey, $cm2, $leo, '2580'));
        $this->commandBus()->dispatch(new LockDeviceInput($post->deviceKey));

        // bloqué dans CM2 B après 5 codes faux
        for ($i = 0; $i < 5; ++$i) {
            $this->commandBus()->dispatch(new UnlockClassPupilInput($post->deviceKey, $cm2, $leo, '1357'));
        }
        try {
            $this->commandBus()->dispatch(new UnlockClassPupilInput($post->deviceKey, $cm2, $leo, '2580'));
            self::fail('Blocked in CM2 B.');
        } catch (PupilBlockedException) {
        }
        // par sa tuile, le poste le refuse : il est bloqué dans une de ses classes
        try {
            $this->commandBus()->dispatch(new UnlockDeviceChildInput($post->deviceKey, $leo, '2580'));
            self::fail('Blocked through the device too.');
        } catch (PupilBlockedException) {
        }

        // par l'autre classe du poste : 5 essais de cette classe (règle voulue, 5 essais par classe et par poste)
        $left = [];
        for ($i = 0; $i < 4; ++$i) {
            $left[] = $this->commandBus()->dispatch(new UnlockClassPupilInput($post->deviceKey, $english, $leo, '1357'))->attemptsLeft;
        }
        $opened = $this->commandBus()->dispatch(new UnlockClassPupilInput($post->deviceKey, $english, $leo, '2580'));

        self::assertSame([4, 3, 2, 1], $left);
        self::assertNull($opened->attemptsLeft);
        self::assertTrue($this->queryBus()->ask(new GetClassroomInput($teacher, $cm2))->children[0]->blocked);
        self::assertFalse($this->queryBus()->ask(new GetClassroomInput($teacher, $english))->children[0]->blocked);
    }

    public function testALockedPupilLinkedByTheClassroomIsListedLocked(): void
    {
        [$teacher, , $cm2, $leo] = $this->classroomWithLeo();
        $post = $this->prepare($teacher, $cm2);
        $this->commandBus()->dispatch(new UnlockClassPupilInput($post->deviceKey, $cm2, $leo, '2580'));

        // fin de session : verrouillé, toujours listé (absent de la liste = retiré du poste)
        $this->commandBus()->dispatch(new LockDeviceInput($post->deviceKey));

        $children = $this->queryBus()->ask(new ListDeviceChildrenInput($post->deviceKey))->children;
        self::assertCount(1, $children);
        self::assertFalse($children[0]->unlocked);
        self::assertSame($cm2->value, $children[0]->classroomId);
    }

    public function testTheTeacherChoosesANewPinThatUnblocksThePupil(): void
    {
        [$teacher, , $cm2, $leo] = $this->classroomWithLeo();
        $post = $this->prepare($teacher, $cm2);
        for ($i = 0; $i < 5; ++$i) {
            $this->commandBus()->dispatch(new UnlockClassPupilInput($post->deviceKey, $cm2, $leo, '1357'));
        }

        $this->commandBus()->dispatch(new SetClassroomChildPinInput($teacher, $cm2, $leo, '4826'));

        self::assertFalse($this->queryBus()->ask(new GetClassroomInput($teacher, $cm2))->children[0]->blocked);
        // un e-mail de blocage, puis un du nouveau code
        self::assertEmailCount(2);
        $email = self::getMailerMessage(1);
        self::assertInstanceOf(Message::class, $email);
        self::assertEmailAddressContains($email, 'To', 'parent@example.org');
        self::assertEmailTextBodyContains($email, 'nouveau code');
        self::assertStringNotContainsString('4826', (string) $email->getTextBody());
        self::assertNull($this->commandBus()->dispatch(new UnlockClassPupilInput($post->deviceKey, $cm2, $leo, '4826'))->attemptsLeft);
    }

    public function testANewPinFromAParentUnblocksThePupil(): void
    {
        [$teacher, $parent, $cm2, $leo] = $this->classroomWithLeo();
        $post = $this->prepare($teacher, $cm2);
        for ($i = 0; $i < 5; ++$i) {
            $this->commandBus()->dispatch(new UnlockClassPupilInput($post->deviceKey, $cm2, $leo, '1357'));
        }

        $this->commandBus()->dispatch(new SetChildPinInput($parent, $leo, '4826'));

        self::assertFalse($this->queryBus()->ask(new GetChildInput($parent, $leo))->classrooms[0]->blocked);
    }

    public function testAPupilWithoutAPinOrOutsideTheClassroomCannotOpen(): void
    {
        [$teacher, $parent, $cm2] = $this->classroomWithLeo();
        $post = $this->prepare($teacher, $cm2);
        $tom = $this->createChild($parent, 'Tom');
        $this->join($parent, $tom, $cm2, 'Tom B.', $teacher);

        try {
            $this->commandBus()->dispatch(new UnlockClassPupilInput($post->deviceKey, $cm2, $tom, '2580'));
            self::fail('A pupil without a PIN cannot open.');
        } catch (PinNotSetException) {
        }
        $other = $this->createChild($parent, 'Zoé');
        try {
            $this->commandBus()->dispatch(new UnlockClassPupilInput($post->deviceKey, $cm2, $other, '2580'));
            self::fail('A child outside the classroom cannot open.');
        } catch (ClassroomNotFoundException) {
        }
        // une classe que ce poste ne porte pas
        $this->expectException(ClassroomNotFoundException::class);
        $this->commandBus()->dispatch(new UnlockClassPupilInput($post->deviceKey, $this->createClassroom($teacher, '6e A'), $tom, '2580'));
    }

    public function testAPupilWhoLeavesTheClassroomLeavesItsPosts(): void
    {
        [$teacher, $parent, $cm2, $leo] = $this->classroomWithLeo();
        $tom = $this->createChild($parent, 'Tom');
        $this->setPin($parent, $tom);
        $this->join($parent, $tom, $cm2, 'Tom B.', $teacher);
        $post = $this->prepare($teacher, $cm2);
        $this->commandBus()->dispatch(new UnlockClassPupilInput($post->deviceKey, $cm2, $leo, '2580'));
        $this->commandBus()->dispatch(new UnlockClassPupilInput($post->deviceKey, $cm2, $tom, '2580'));

        $this->commandBus()->dispatch(new LeaveClassroomInput($parent, $leo, $cm2));
        $this->commandBus()->dispatch(new RemoveClassroomChildInput($teacher, $cm2, $tom));
        $this->entityManager()->clear();

        self::assertSame([], $this->queryBus()->ask(new ListDeviceChildrenInput($post->deviceKey))->children);
    }

    public function testARemovedPostLosesTheClassroomAndIsForgottenWhenEmpty(): void
    {
        [$teacher, , $cm2, $leo] = $this->classroomWithLeo();
        $english = $this->createClassroom($teacher, 'Atelier anglais');
        $post = $this->prepare($teacher, $cm2);
        $this->commandBus()->dispatch(new PrepareClassPostInput($this->postCode($teacher, $english), $post->deviceKey));
        $this->commandBus()->dispatch(new UnlockClassPupilInput($post->deviceKey, $cm2, $leo, '2580'));

        $this->commandBus()->dispatch(new RemoveClassroomPostInput($teacher, $cm2, $post->deviceId));
        $this->entityManager()->clear();
        self::assertSame([], $this->queryBus()->ask(new ListDeviceChildrenInput($post->deviceKey))->children);
        self::assertSame(['Atelier anglais'], array_map(static fn (DeviceClassroomOutput $one): string => $one->name, $this->queryBus()->ask(new ListDeviceClassroomsInput($post->deviceKey))->classrooms));
        self::assertSame([], $this->queryBus()->ask(new ListClassroomPostsInput($teacher, $cm2))->posts);

        // une classe qu'il ne porte plus, un autre enseignant : invisible
        try {
            $this->commandBus()->dispatch(new RemoveClassroomPostInput($teacher, $cm2, $post->deviceId));
            self::fail('The post does not carry this classroom anymore.');
        } catch (DeviceNotFoundException) {
        }

        $this->commandBus()->dispatch(new RemoveClassroomPostInput($teacher, $english, $post->deviceId));
        $this->entityManager()->clear();
        $this->expectException(UnknownDeviceException::class);
        $this->queryBus()->ask(new ListDeviceClassroomsInput($post->deviceKey));
    }

    public function testADeletedClassroomLeavesItsPosts(): void
    {
        [$teacher, , $cm2, $leo] = $this->classroomWithLeo();
        $post = $this->prepare($teacher, $cm2);
        $this->commandBus()->dispatch(new UnlockClassPupilInput($post->deviceKey, $cm2, $leo, '2580'));

        $this->commandBus()->dispatch(new DeleteClassroomInput($teacher, $cm2));
        $this->entityManager()->clear();

        self::assertSame([], $this->queryBus()->ask(new ListDeviceClassroomsInput($post->deviceKey))->classrooms);
        self::assertSame([], $this->queryBus()->ask(new ListDeviceChildrenInput($post->deviceKey))->children);
    }

    public function testAClassroomOfAnotherTeacherIsInvisible(): void
    {
        [$teacher, , $cm2, $leo] = $this->classroomWithLeo();
        $other = $this->adult('autre@example.org', Role::Teacher);

        foreach ([
            fn (): Output => $this->commandBus()->dispatch(new CreateClassPostCodeInput($other, $cm2)),
            fn (): Output => $this->queryBus()->ask(new ListClassroomPostsInput($other, $cm2)),
            fn (): Output => $this->commandBus()->dispatch(new SetClassroomChildPinInput($other, $cm2, $leo, '4826')),
        ] as $call) {
            try {
                $call();
                self::fail('The classroom of another teacher is invisible.');
            } catch (ClassroomNotFoundException) {
            }
        }
        $this->expectException(ClassroomNotFoundException::class);
        $this->commandBus()->dispatch(new SetClassroomChildPinInput($teacher, $cm2, ChildId::generate(), '4826'));
    }

    /**
     * Un enseignant, un parent, la classe « CM2 B » et Léo (code 2580) rattaché sous « Léo B. ».
     *
     * @return array{AdultId, AdultId, ClassroomId, ChildId}
     */
    private function classroomWithLeo(): array
    {
        $teacher = $this->adult('prof@example.org', Role::Teacher);
        $cm2 = $this->createClassroom($teacher, 'CM2 B');
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $this->setPin($parent, $leo);
        $this->join($parent, $leo, $cm2, 'Léo B.', $teacher);

        return [$teacher, $parent, $cm2, $leo];
    }

    private function createClassroom(AdultId $teacher, string $name): ClassroomId
    {
        return $this->commandBus()->dispatch(new CreateClassroomInput($teacher, ClassroomName::fromString($name), null))->classroomId;
    }

    private function createChild(AdultId $parent, string $pseudo): ChildId
    {
        return $this->commandBus()->dispatch(new CreateChildInput($parent, Pseudo::fromString($pseudo), Level::fromString('cm2'), Avatar::fromString('🦊')))->childId;
    }

    private function setPin(AdultId $parent, ChildId $childId): void
    {
        $this->commandBus()->dispatch(new SetChildPinInput($parent, $childId, '2580'));
    }

    private function join(AdultId $parent, ChildId $childId, ClassroomId $classroomId, string $displayName, AdultId $teacher): void
    {
        $code = $this->queryBus()->ask(new GetClassroomInput($teacher, $classroomId))->classroom->joinCode;
        $this->commandBus()->dispatch(new JoinClassroomInput($parent, $childId, JoinCode::fromString($code), DisplayName::fromString($displayName)));
    }

    private function postCode(AdultId $teacher, ClassroomId $classroomId): string
    {
        return $this->commandBus()->dispatch(new CreateClassPostCodeInput($teacher, $classroomId))->code;
    }

    private function prepare(AdultId $teacher, ClassroomId $classroomId): PrepareClassPostOutput
    {
        return $this->commandBus()->dispatch(new PrepareClassPostInput($this->postCode($teacher, $classroomId)));
    }

    private function device(DeviceId $id): Device
    {
        return $this->entityManager()->find(Device::class, $id->value) ?? self::fail('No device.');
    }
}
