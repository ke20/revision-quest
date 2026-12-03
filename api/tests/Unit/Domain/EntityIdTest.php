<?php

declare(strict_types=1);

namespace App\Tests\Unit\Domain;

use App\Domain\Account\AdultId;
use App\Domain\Family\ChildId;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

final class EntityIdTest extends TestCase
{
    public function testAUuidV4(): void
    {
        $id = AdultId::fromString('0B8C5A1E-3F2D-4C6B-9A7E-1D2C3B4A5F60');

        self::assertSame('0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60', $id->value);
        self::assertTrue($id->equals(AdultId::fromString('0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60')));
    }

    public function testGeneratedIdsAreUuidV4(): void
    {
        $id = AdultId::generate();

        self::assertMatchesRegularExpression('/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/', $id->value);
        self::assertFalse($id->equals(AdultId::generate()));
    }

    public function testTheIdOfAnotherEntityIsNeverEqual(): void
    {
        $value = '0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60';

        self::assertFalse(AdultId::fromString($value)->equals(ChildId::fromString($value)));
    }

    #[DataProvider('notUuidV4')]
    public function testNotAUuidV4(string $value): void
    {
        $this->expectException(\InvalidArgumentException::class);
        AdultId::fromString($value);
    }

    /**
     * @return iterable<string, array{string}>
     */
    public static function notUuidV4(): iterable
    {
        yield 'not a UUID' => ['42'];
        yield 'UUID v7' => ['019ac1d2-7e3f-7a10-8b2c-3d4e5f607182'];
    }
}
