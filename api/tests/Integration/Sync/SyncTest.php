<?php

declare(strict_types=1);

namespace App\Tests\Integration\Sync;

use App\Application\Command\Device\CreatePairingCode\CreatePairingCodeInput;
use App\Application\Command\Device\PairDevice\PairDeviceInput;
use App\Application\Command\Device\PairDevice\PairedDeviceOutput;
use App\Application\Command\Family\CreateChild\CreateChildInput;
use App\Application\Command\Family\RequestChildDeletion\RequestChildDeletionInput;
use App\Application\Command\Family\SetChildPin\SetChildPinInput;
use App\Application\Command\Sync\PutSave\PutSaveInput;
use App\Application\Command\Sync\PutSave\PutSaveOutput;
use App\Application\Query\Account\Export\ExportInput;
use App\Application\Query\Sync\GetSave\GetSaveInput;
use App\Application\Query\Sync\SaveOutput;
use App\Domain\Account\AdultId;
use App\Domain\Device\Device;
use App\Domain\Device\DeviceKey;
use App\Domain\Device\Exception\ChildNotLinkedException;
use App\Domain\Device\Exception\DeviceActionRefusedException;
use App\Domain\Device\Exception\UnknownDeviceException;
use App\Domain\Family\Avatar;
use App\Domain\Family\ChildId;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Domain\Sync\ChildSave;
use App\Domain\Sync\SaveData;
use App\Tests\Integration\IntegrationTestCase;
use App\Tests\SaveExample;

/**
 * Lire et écrire la sauvegarde d'un enfant par le vrai bus, avec Doctrine et PostgreSQL.
 */
final class SyncTest extends IntegrationTestCase
{
    /** @var array<string, AdultId> le parent de chaque enfant créé */
    private array $parents = [];

    public function testEachWriteStartsFromTheLastVersionRead(): void
    {
        self::mockTime('2026-12-07 10:00:00');
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $tablet = $this->pair($parent, $leo);
        $phone = $this->pair($parent, $leo, DeviceKey::generate());
        self::assertNull($this->read($tablet->deviceKey, $leo));

        $first = $this->write($tablet->deviceKey, $leo, 0, SaveExample::json(100));
        self::assertTrue($first->written);
        self::assertSame(1, $first->save->version);

        // le téléphone avait lu la version 0 : la tablette a écrit depuis, il reçoit la copie à fusionner
        $conflict = $this->write($phone->deviceKey, $leo, 0, SaveExample::json(200));
        self::assertFalse($conflict->written);
        self::assertSame(1, $conflict->save->version);
        self::assertSame(100, $this->xp($conflict->save));

        self::mockTime('2026-12-07 10:05:00');
        $second = $this->write($phone->deviceKey, $leo, 1, SaveExample::json(300));
        self::assertSame([true, 2], [$second->written, $second->save->version]);
        self::assertEquals(new \DateTimeImmutable('2026-12-07 10:05:00'), $second->save->updatedAt);

        $this->entityManager()->clear();
        $read = $this->read($tablet->deviceKey, $leo) ?? self::fail('No save.');
        self::assertSame(2, $read->version);
        // gardée telle quelle par PostgreSQL (jsonb) : les objets vides restent des objets
        self::assertEquals(json_decode(SaveExample::json(300)), json_decode($read->data));
        self::assertEquals(new \DateTimeImmutable('2026-12-07 10:00:00'), $this->device($tablet)->lastSyncAt());
        self::assertEquals(new \DateTimeImmutable('2026-12-07 10:05:00'), $this->device($phone)->lastSyncAt());
    }

    public function testWithNothingOnTheServerAnyWriteBecomesTheFirstVersion(): void
    {
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $tablet = $this->pair($parent, $leo);

        $written = $this->write($tablet->deviceKey, $leo, 7, SaveExample::json());

        self::assertSame([true, 1], [$written->written, $written->save->version]);
    }

    public function testOnASharedPostOnlyTheUnlockedChildSyncsAndEachWriteExtendsTheUnlock(): void
    {
        self::mockTime('2026-12-07 10:00:00');
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $tom = $this->createChild($this->adult('voisin@example.org'), 'Tom');
        $post = $this->pair($parent, $leo, shared: true);
        $this->pair($this->adultOf($tom), $tom, $post->deviceKey);

        // Tom vient de se relier : il est déverrouillé, Léo ne l'est plus
        foreach ([fn (): ?SaveOutput => $this->read($post->deviceKey, $leo), fn (): PutSaveOutput => $this->write($post->deviceKey, $leo, 0, SaveExample::json())] as $sync) {
            try {
                $sync();
                self::fail('A locked child cannot sync.');
            } catch (DeviceActionRefusedException) {
                $this->addToAssertionCount(1);
            }
        }

        self::mockTime('2026-12-07 10:09:00');
        $this->write($post->deviceKey, $tom, 0, SaveExample::json());
        self::mockTime('2026-12-07 10:15:00');
        self::assertSame(1, $this->read($post->deviceKey, $tom)?->version);
        self::mockTime('2026-12-07 10:19:00');
        $this->expectException(DeviceActionRefusedException::class);
        $this->read($post->deviceKey, $tom);
    }

    public function testAnUnknownKeyOrAnUnlinkedChild(): void
    {
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $zoe = $this->createChild($parent, 'Zoé');
        $tablet = $this->pair($parent, $leo);

        try {
            $this->read(DeviceKey::generate(), $leo);
            self::fail('An unknown key reads nothing.');
        } catch (UnknownDeviceException) {
            $this->addToAssertionCount(1);
        }
        $this->expectException(ChildNotLinkedException::class);
        $this->write($tablet->deviceKey, $zoe, 0, SaveExample::json());
    }

    public function testTheExportHoldsTheSaveAndDeletingTheChildDeletesIt(): void
    {
        $parent = $this->adult('parent@example.org');
        $leo = $this->createChild($parent, 'Léo');
        $tablet = $this->pair($parent, $leo);
        $this->write($tablet->deviceKey, $leo, 0, SaveExample::json(150));

        $export = $this->queryBus()->ask(new ExportInput($parent));
        self::assertSame(150, $this->xp($export->children[0]->save ?? self::fail('No save in the export.')));

        $this->commandBus()->dispatch(new RequestChildDeletionInput($parent, $leo));
        $this->entityManager()->clear();
        self::assertNull($this->entityManager()->find(ChildSave::class, $leo->value));
    }

    private function read(DeviceKey $key, ChildId $childId): ?SaveOutput
    {
        return $this->queryBus()->ask(new GetSaveInput($key, $childId))->save;
    }

    private function write(DeviceKey $key, ChildId $childId, int $baseVersion, string $json): PutSaveOutput
    {
        return $this->commandBus()->dispatch(new PutSaveInput($key, $childId, $baseVersion, SaveData::fromJson($json)));
    }

    private function xp(SaveOutput $save): int
    {
        $data = json_decode($save->data, true, flags: \JSON_THROW_ON_ERROR);
        self::assertIsArray($data);
        self::assertIsArray($data['state']);
        self::assertIsInt($data['state']['xp']);

        return $data['state']['xp'];
    }

    private function device(PairedDeviceOutput $paired): Device
    {
        return $this->entityManager()->find(Device::class, $paired->deviceId->value) ?? self::fail('No device.');
    }

    private function createChild(AdultId $parent, string $pseudo): ChildId
    {
        $childId = $this->commandBus()->dispatch(new CreateChildInput($parent, Pseudo::fromString($pseudo), Level::fromString('cm2'), Avatar::fromString('🦊')))->childId;
        $this->commandBus()->dispatch(new SetChildPinInput($parent, $childId, '2580'));
        $this->parents[$childId->value] = $parent;

        return $childId;
    }

    private function adultOf(ChildId $childId): AdultId
    {
        return $this->parents[$childId->value];
    }

    private function pair(AdultId $parent, ChildId $childId, ?DeviceKey $deviceKey = null, bool $shared = false): PairedDeviceOutput
    {
        $code = $this->commandBus()->dispatch(new CreatePairingCodeInput($parent, $childId))->code;

        return $this->commandBus()->dispatch(PairDeviceInput::withPairingCode($code, $deviceKey, shared: $shared))->paired ?? self::fail('The device is not paired.');
    }
}
