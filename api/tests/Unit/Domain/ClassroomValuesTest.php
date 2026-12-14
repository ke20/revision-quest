<?php

declare(strict_types=1);

namespace App\Tests\Unit\Domain;

use App\Domain\Classroom\ClassroomName;
use App\Domain\Classroom\DisplayName;
use App\Domain\Classroom\JoinCode;
use App\Domain\Classroom\Subject;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

final class ClassroomValuesTest extends TestCase
{
    public function testAClassroomNameIsTrimmedAndKeepsItsEmoji(): void
    {
        self::assertSame('5e B — anglais 🇬🇧', ClassroomName::fromString("  5e B — anglais 🇬🇧\n")->value);
        self::assertSame(str_repeat('a', 60), ClassroomName::fromString(str_repeat('a', 60))->value);
    }

    #[DataProvider('invalidClassroomNames')]
    public function testAnInvalidClassroomNameIsRefused(string $name, string $message): void
    {
        $this->expectException(\InvalidArgumentException::class);
        $this->expectExceptionMessage($message);
        ClassroomName::fromString($name);
    }

    /**
     * @return iterable<string, array{string, string}>
     */
    public static function invalidClassroomNames(): iterable
    {
        yield 'vide' => ['  ', 'obligatoire'];
        yield 'trop long' => [str_repeat('a', 61), '60 caractères'];
        yield 'sens d\'écriture forcé' => ["5e B\u{202E}", 'invisible'];
        yield 'retour à la ligne' => ["5e\nB", 'invisible'];
    }

    public function testADisplayNameComparesWithoutCaseNorExtraSpaces(): void
    {
        $name = DisplayName::fromString(' Léo  B. ');

        self::assertSame('Léo  B.', $name->value);
        self::assertSame('léo b.', $name->key());
        self::assertSame(DisplayName::fromString('LÉO B.')->key(), $name->key());
        // é écrit en deux caractères (e + accent) : même nom
        self::assertSame(DisplayName::fromString("Le\u{301}o B.")->key(), $name->key());
        self::assertNotSame(DisplayName::fromString('Léo M.')->key(), $name->key());
    }

    #[DataProvider('invalidDisplayNames')]
    public function testAnInvalidDisplayNameIsRefused(string $name, string $message): void
    {
        $this->expectException(\InvalidArgumentException::class);
        $this->expectExceptionMessage($message);
        DisplayName::fromString($name);
    }

    /**
     * @return iterable<string, array{string, string}>
     */
    public static function invalidDisplayNames(): iterable
    {
        yield 'vide' => [' ', 'obligatoire'];
        yield 'trop long' => [str_repeat('é', 31), '30 caractères'];
        yield 'largeur nulle' => ["Léo\u{200B}", 'invisible'];
        yield 'accents empilés' => ["Le\u{301}\u{301}\u{301}\u{301}o", 'accents'];
    }

    public function testAJoinCodeIsReadAsTyped(): void
    {
        self::assertSame('K7P2QX', JoinCode::fromString('k7p-2qx')->value);
        self::assertSame('K7P2QX', JoinCode::fromString('K7P 2QX')->value);
        self::assertTrue(JoinCode::fromString('K7P2QX')->equals(JoinCode::fromString('k7p2qx')));
    }

    public function testAGeneratedJoinCodeIsUnused(): void
    {
        $used = [];
        $code = JoinCode::generate(static function (JoinCode $code) use (&$used): bool {
            $used[] = $code->value;

            return 1 === \count($used);
        });

        self::assertCount(2, $used);
        self::assertSame($used[1], $code->value);
        self::assertMatchesRegularExpression('/^[A-HJ-NP-Z2-9]{6}$/', $code->value);
    }

    #[DataProvider('invalidJoinCodes')]
    public function testAnInvalidJoinCodeIsRefused(string $code): void
    {
        $this->expectException(\InvalidArgumentException::class);
        JoinCode::fromString($code);
    }

    /**
     * @return iterable<string, array{string}>
     */
    public static function invalidJoinCodes(): iterable
    {
        yield 'trop court' => ['K7P2Q'];
        yield 'trop long' => ['K7P2QXA'];
        yield 'O ambigu' => ['K7P2QO'];
        yield 'chiffre 1' => ['K7P2Q1'];
    }

    public function testASubjectIsOneOfTheGame(): void
    {
        self::assertSame(Subject::PhysiqueChimie, Subject::fromString('physique-chimie'));
        self::assertSame('Français', Subject::Francais->label());

        $this->expectException(\InvalidArgumentException::class);
        Subject::fromString('latin');
    }
}
