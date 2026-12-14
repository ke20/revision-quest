<?php

declare(strict_types=1);

namespace App\Tests\Unit\Domain;

use App\Domain\Account\Adult;
use App\Domain\Account\Role;
use App\Domain\Family\Avatar;
use App\Domain\Family\Child;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email;
use App\Domain\Sync\ChildSave;
use App\Domain\Sync\SaveData;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Clock\Test\ClockSensitiveTrait;

/**
 * La copie du serveur d'une sauvegarde et sa version.
 */
final class ChildSaveTest extends TestCase
{
    use ClockSensitiveTrait;

    public function testEachWriteFromTheCurrentVersionAddsOne(): void
    {
        self::mockTime('2026-12-07 10:00:00');
        $save = ChildSave::first($this->child(), SaveData::fromJson('{"xp":1}'));
        self::assertSame(1, $save->version());

        self::mockTime('2026-12-07 10:05:00');
        self::assertTrue($save->write(1, SaveData::fromJson('{"xp":2}')));

        self::assertSame(2, $save->version());
        self::assertSame('{"xp":2}', $save->data()->json);
        self::assertEquals(new \DateTimeImmutable('2026-12-07 10:05:00'), $save->updatedAt());
    }

    public function testAWriteFromAnOlderVersionChangesNothing(): void
    {
        $save = ChildSave::first($this->child(), SaveData::fromJson('{"xp":1}'));
        $save->write(1, SaveData::fromJson('{"xp":2}'));

        self::assertFalse($save->write(1, SaveData::fromJson('{"xp":3}')));
        self::assertFalse($save->write(0, SaveData::fromJson('{"xp":3}')));

        self::assertSame(2, $save->version());
        self::assertSame('{"xp":2}', $save->data()->json);
    }

    /**
     * @return iterable<string, array{string}>
     */
    public static function invalidData(): iterable
    {
        yield 'not JSON' => ['{"xp":'];
        yield 'a list' => ['[1,2]'];
        yield 'a number' => ['12'];
        yield 'too large' => ['{"a":"'.str_repeat('x', SaveData::MAX_BYTES).'"}'];
    }

    #[DataProvider('invalidData')]
    public function testOnlyAJsonObjectUpToTheMaximumSize(string $json): void
    {
        $this->expectException(\InvalidArgumentException::class);
        SaveData::fromJson($json);
    }

    public function testAnObjectOfTheMaximumSizeIsAccepted(): void
    {
        $json = '{"a":"'.str_repeat('x', SaveData::MAX_BYTES - 8).'"}';

        self::assertSame(SaveData::MAX_BYTES, \strlen($json));
        self::assertSame($json, SaveData::fromJson($json)->json);
    }

    private function child(): Child
    {
        $adult = Adult::firstLogin(Email::fromString('parent@example.org'));
        $adult->acceptPrivacy();
        $adult->chooseRole(Role::Parent, false);

        return Child::create($adult, Pseudo::fromString('Léo'), Level::fromString('cm2'), Avatar::fromString('🦊'));
    }
}
