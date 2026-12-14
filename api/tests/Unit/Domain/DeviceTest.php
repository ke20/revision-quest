<?php

declare(strict_types=1);

namespace App\Tests\Unit\Domain;

use App\Domain\Account\Adult;
use App\Domain\Account\Role;
use App\Domain\Classroom\Classroom;
use App\Domain\Classroom\ClassroomName;
use App\Domain\Classroom\JoinCode;
use App\Domain\Device\Device;
use App\Domain\Device\DeviceChild;
use App\Domain\Device\DeviceClassroom;
use App\Domain\Device\DeviceLabel;
use App\Domain\Device\Exception\DeviceActionRefusedException;
use App\Domain\Device\Exception\FamilyDeviceException;
use App\Domain\Family\Avatar;
use App\Domain\Family\Child;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Clock\Test\ClockSensitiveTrait;

final class DeviceTest extends TestCase
{
    use ClockSensitiveTrait;

    public function testAChildIsLinkedOnce(): void
    {
        self::mockTime('2026-12-06 10:00:00');
        $device = Device::register(str_repeat('a', 64), DeviceLabel::fromString('Tablette'));
        $parent = $this->adult('parent@example.org');
        $leo = $this->child('Léo', $parent);
        $zoe = $this->child('Zoé', $parent);

        $device->link($leo);
        self::mockTime('2026-12-06 10:05:00');
        $device->link($zoe);
        $device->link($leo);

        self::assertSame([$leo, $zoe], $device->children());
        self::assertTrue($device->isLinkedTo($zoe->id()));
        self::assertEquals(new \DateTimeImmutable('2026-12-06 10:05:00'), $device->updatedAt());
        self::assertNull($device->lastSyncAt());
    }

    public function testAChildIsUnlinked(): void
    {
        $device = Device::register(str_repeat('a', 64), DeviceLabel::fromString('Tablette'));
        $parent = $this->adult('parent@example.org');
        $leo = $this->child('Léo', $parent);
        $zoe = $this->child('Zoé', $parent);
        $device->link($leo);
        $device->link($zoe);

        $device->unlink($leo->id());
        $device->unlink($leo->id());

        self::assertSame([$zoe], $device->children());
        self::assertFalse($device->isLinkedTo($leo->id()));
    }

    public function testAFamilyDeviceCarriesOneFamily(): void
    {
        $parent = $this->adult('parent@example.org');
        $leo = $this->child('Léo', $parent);
        $zoe = $this->child('Zoé', $parent);
        $tom = $this->child('Tom', $this->adult('voisin@example.org'));
        $device = Device::register(str_repeat('a', 64), DeviceLabel::fromString('Tablette'));

        self::assertTrue($device->accepts($tom));
        $device->link($leo);

        self::assertTrue($device->accepts($zoe));
        self::assertFalse($device->accepts($tom));
        // une famille recomposée : un parent en commun suffit
        $tom->addGuardian($parent);
        self::assertTrue($device->accepts($tom));
        // seul enfant : toujours déverrouillé, sans code
        self::assertFalse($device->requiresPin($leo->id()));
        self::assertTrue($device->isUnlocked($leo->id()));
        self::assertFalse($device->isUnlocked($zoe->id()));

        // une fratrie : le code est demandé ; Zoé, qui vient de se relier, est déverrouillée
        $device->link($zoe);
        self::assertTrue($device->requiresPin($leo->id()));
        self::assertTrue($device->isUnlocked($zoe->id()));
        self::assertFalse($device->isUnlocked($leo->id()));

        // Zoé part : Léo, resté seul, doit taper son code une fois (sinon faire partir Zoé suffirait à l'ouvrir)
        $device->unlink($zoe->id());
        self::assertTrue($device->requiresPin($leo->id()));
        self::assertFalse($device->isUnlocked($leo->id()));
        $device->unlock($leo->id());
        self::mockTime('+1 day');
        self::assertFalse($device->requiresPin($leo->id()));
        self::assertTrue($device->isUnlocked($leo->id()));

        $this->expectException(\LogicException::class);
        // un appareil familial refuse une autre famille (PairDevice crée alors un nouvel appareil)
        $device->link($this->child('Max', $this->adult('autre@example.org')));
    }

    public function testASharedDeviceUnlocksOneChildAtATime(): void
    {
        self::mockTime('2026-12-06 10:00:00');
        $leo = $this->child('Léo');
        $tom = $this->child('Tom', $this->adult('voisin@example.org'));
        $device = Device::register(str_repeat('a', 64), DeviceLabel::fromString('Poste 3'), shared: true);

        $device->link($leo);
        self::assertTrue($device->isUnlocked($leo->id()));
        self::assertEquals(new \DateTimeImmutable('2026-12-06 10:10:00'), $device->linkOf($leo->id())->unlockedUntil());

        self::assertTrue($device->accepts($tom));
        $device->link($tom);
        self::assertTrue($device->isUnlocked($tom->id()));
        self::assertFalse($device->isUnlocked($leo->id()));

        self::mockTime('2026-12-06 10:10:00');
        self::assertFalse($device->isUnlocked($tom->id()));

        $device->unlock($leo->id());
        $device->lock();
        self::assertFalse($device->isUnlocked($leo->id()));
        self::assertEquals(new \DateTimeImmutable('2026-12-06 10:10:00'), $device->linkOf($leo->id())->lastUsedAt());
    }

    public function testALockedChildCannotLeaveASharedDevice(): void
    {
        $leo = $this->child('Léo');
        $device = Device::register(str_repeat('a', 64), DeviceLabel::fromString('Poste 3'), shared: true);
        $device->link($leo);
        $device->lock();

        try {
            $device->removeChild($leo->id());
            self::fail('A locked child is refused.');
        } catch (DeviceActionRefusedException) {
            $this->addToAssertionCount(1);
        }

        $device->unlock($leo->id());
        $device->removeChild($leo->id());
        self::assertSame([], $device->children());
    }

    public function testWrongPinsAreCounted(): void
    {
        $leo = $this->child('Léo');
        $device = Device::register(str_repeat('a', 64), DeviceLabel::fromString('Poste 3'), shared: true);
        $device->link($leo);
        $link = $device->linkOf($leo->id());

        self::assertSame([4, 3], [$link->recordFailedPinAttempt(), $link->recordFailedPinAttempt()]);
        $device->unlock($leo->id());
        self::assertSame(DeviceChild::MAX_PIN_ATTEMPTS - 1, $link->recordFailedPinAttempt());
        for ($i = 0; $i < 3; ++$i) {
            $link->recordFailedPinAttempt();
        }
        self::assertSame(0, $link->recordFailedPinAttempt());
    }

    public function testRenameKeepsTheSameValue(): void
    {
        $label = DeviceLabel::fromString('Tablette');
        $device = Device::register(str_repeat('a', 64), $label);

        $device->rename(DeviceLabel::fromString('Tablette'));
        self::assertSame($label, $device->label());

        $device->rename(DeviceLabel::fromString(' Téléphone de Léo '));
        self::assertSame('Téléphone de Léo', $device->label()->value);
    }

    public function testFiveWrongPinsRemoveTheProfileAndLockTheOthers(): void
    {
        $parent = $this->adult('parent@example.org');
        $leo = $this->child('Léo', $parent);
        $zoe = $this->child('Zoé', $parent);
        $device = Device::register(str_repeat('a', 64), DeviceLabel::fromString('Tablette'));
        $device->link($leo);
        $device->link($zoe);

        $left = [];
        for ($i = 0; $i < DeviceChild::MAX_PIN_ATTEMPTS; ++$i) {
            $left[] = $device->recordWrongPin($zoe->id());
        }

        self::assertSame([4, 3, 2, 1, 0], $left);
        self::assertSame([$leo], $device->children());
        self::assertFalse($device->isUnlocked($leo->id()));
    }

    public function testAParentUnlinksOnlyTheirChildren(): void
    {
        $parent = $this->adult('parent@example.org');
        $neighbour = $this->adult('voisin@example.org');
        $leo = $this->child('Léo', $parent);
        $tom = $this->child('Tom', $neighbour);
        $device = Device::register(str_repeat('a', 64), DeviceLabel::fromString('Poste 3'), shared: true);
        $device->link($leo);
        $device->link($tom);

        $device->unlinkChildrenOf($parent->id());

        self::assertSame([$tom], $device->children());
        self::assertTrue($device->linkOf($tom->id())->isPinRequired());
    }

    public function testOnlyAFamilyDeviceIsForgotten(): void
    {
        Device::register(str_repeat('a', 64), DeviceLabel::fromString('Tablette'))->assertForgettable();

        $this->expectException(DeviceActionRefusedException::class);
        Device::register(str_repeat('b', 64), DeviceLabel::fromString('Poste 3'), shared: true)->assertForgettable();
    }

    public function testLinkingAgainRefreshesTheLastUse(): void
    {
        self::mockTime('2026-12-06 10:00:00');
        $leo = $this->child('Léo');
        $device = Device::register(str_repeat('a', 64), DeviceLabel::fromString('Tablette'));
        $device->link($leo);

        self::mockTime('2026-12-20 10:00:00');
        $device->link($leo);

        self::assertEquals(new \DateTimeImmutable('2026-12-20 10:00:00'), $device->linkOf($leo->id())->lastUsedAt());
    }

    public function testASyncExtendsTheUnlockAndDatesTheDevice(): void
    {
        self::mockTime('2026-12-07 10:00:00');
        $leo = $this->child('Léo');
        $tom = $this->child('Tom', $this->adult('voisin@example.org'));
        $device = Device::register(str_repeat('a', 64), DeviceLabel::fromString('Poste 3'), shared: true);
        $device->link($leo);

        self::mockTime('2026-12-07 10:08:00');
        $device->recordSync($leo->id());

        self::assertEquals(new \DateTimeImmutable('2026-12-07 10:18:00'), $device->linkOf($leo->id())->unlockedUntil());
        self::assertEquals(new \DateTimeImmutable('2026-12-07 10:08:00'), $device->linkOf($leo->id())->lastUsedAt());
        self::assertEquals(new \DateTimeImmutable('2026-12-07 10:08:00'), $device->lastSyncAt());

        // un autre enfant déverrouillé : Léo est verrouillé, il ne lit ni n'écrit plus sa sauvegarde
        $device->link($tom);
        foreach ([$device->assertUnlocked(...), $device->recordSync(...)] as $action) {
            try {
                $action($leo->id());
                self::fail('A locked child cannot sync.');
            } catch (DeviceActionRefusedException) {
            }
        }
        self::assertNull($device->linkOf($leo->id())->unlockedUntil());
    }

    public function testTheOnlyChildOfAFamilyDeviceSyncsWithoutAPin(): void
    {
        self::mockTime('2026-12-07 10:00:00');
        $leo = $this->child('Léo');
        $device = Device::register(str_repeat('a', 64), DeviceLabel::fromString('Tablette'));
        $device->link($leo);

        self::mockTime('2026-12-07 12:00:00');
        $device->assertUnlocked($leo->id());
        $device->recordSync($leo->id());

        self::assertNull($device->linkOf($leo->id())->unlockedUntil());
        self::assertEquals(new \DateTimeImmutable('2026-12-07 12:00:00'), $device->linkOf($leo->id())->lastUsedAt());
        self::assertEquals(new \DateTimeImmutable('2026-12-07 12:00:00'), $device->lastSyncAt());
    }

    public function testAFamilyDeviceIsNotAClassPost(): void
    {
        $device = Device::register(str_repeat('a', 64), DeviceLabel::fromString('Tablette'));

        $this->expectException(FamilyDeviceException::class);
        $device->addClassroom($this->classroom('K7P2QX'));
    }

    public function testAClassPostCarriesClassroomsAndTheirPupils(): void
    {
        $post = Device::register(str_repeat('a', 64), DeviceLabel::postByDefault(new \DateTimeImmutable('2026-12-15')), true);
        $cm2 = $this->classroom('K7P2QX');
        $english = $this->classroom('K7P2QY');
        $post->addClassroom($cm2);
        $post->addClassroom($english);
        $post->addClassroom($cm2);
        self::assertSame('Poste du 15/12/2026', $post->label()->value);
        self::assertSame([$cm2, $english], array_map(static fn (DeviceClassroom $link): Classroom => $link->classroom(), $post->classroomLinks()));
        self::assertTrue($post->carries($cm2->id()));

        $leo = $this->child('Léo');
        $tom = $this->child('Tom');
        $post->linkThroughClassroom($leo, $cm2);
        self::assertTrue($post->isUnlocked($leo->id()));
        // relié par sa carte, Tom est déverrouillé à son tour (un seul à la fois)
        $post->link($tom);
        self::assertFalse($post->isUnlocked($leo->id()));
        self::assertSame($cm2, $post->linkOf($leo->id())->classroom());
        self::assertNull($post->linkOf($tom->id())->classroom());
        self::assertNotNull($post->classroomLinks()[0]->lastUsedAt());

        // relié par une carte : quitter la classe ne retire pas son profil
        $post->unlinkThroughClassroom($cm2->id(), $tom->id());
        self::assertTrue($post->isLinkedTo($tom->id()));
        $post->unlinkThroughClassroom($english->id(), $leo->id());
        self::assertTrue($post->isLinkedTo($leo->id()));

        $post->removeClassroom($cm2->id());
        self::assertFalse($post->carries($cm2->id()));
        self::assertFalse($post->isLinkedTo($leo->id()));
        self::assertTrue($post->isLinkedTo($tom->id()));

        $post->unlink($tom->id());
        self::assertFalse($post->isEmpty());
        $post->removeClassroom($english->id());
        self::assertTrue($post->isEmpty());
    }

    private function classroom(string $code): Classroom
    {
        $teacher = Adult::firstLogin(Email::fromString('prof@example.org'));
        $teacher->acceptPrivacy();
        $teacher->chooseRole(Role::Teacher, false);

        return Classroom::create($teacher, ClassroomName::fromString('CM2 B'), null, JoinCode::fromString($code));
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
