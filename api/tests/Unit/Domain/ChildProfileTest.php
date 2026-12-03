<?php

declare(strict_types=1);

namespace App\Tests\Unit\Domain;

use App\Domain\Family\Avatar;
use App\Domain\Family\Level;
use App\Domain\Family\Pseudo;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

/**
 * Les objets valeur du profil d'un enfant : pseudo, niveau, avatar.
 */
final class ChildProfileTest extends TestCase
{
    public function testAPseudoIsTrimmed(): void
    {
        self::assertSame('Léo', Pseudo::fromString('  Léo ')->value);
        self::assertSame('Léo', Pseudo::fromString("\u{00A0}Léo\u{3000}")->value);
        self::assertSame('Léo 👨‍👩‍👧', Pseudo::fromString('Léo 👨‍👩‍👧')->value);
        self::assertSame('Zoé-Marie_2015 ⭐', Pseudo::fromString('Zoé-Marie_2015 ⭐')->value);
        self::assertSame(str_repeat('é', 20), Pseudo::fromString(str_repeat('é', 20))->value);
    }

    #[DataProvider('invalidPseudos')]
    public function testAnInvalidPseudo(string $pseudo): void
    {
        $this->expectException(\InvalidArgumentException::class);
        Pseudo::fromString($pseudo);
    }

    /**
     * @return iterable<string, array{string}>
     */
    public static function invalidPseudos(): iterable
    {
        yield 'empty' => [''];
        yield 'blank' => ['   '];
        yield 'too long' => [str_repeat('é', 21)];
        yield 'control character' => ["Lé\u{0007}o"];
        yield 'right-to-left override' => ["Lé\u{202E}o"];
        yield 'zero width space' => ["Lé\u{200B}o"];
        yield 'only non-breaking spaces' => ["\u{00A0}\u{00A0}"];
        yield 'hangul filler' => ["\u{3164}"];
        yield 'line separator' => ["Lé\u{2028}o"];
        yield 'zero width joiner only' => ["\u{200D}"];
        yield 'zero width joiner between letters' => ["L\u{200D}\u{200D}o"];
        yield 'variation selector only' => ["\u{FE0F}"];
        yield 'variation selector after a letter' => ["a\u{FE0F}"];
        yield 'combining mark only' => ["\u{0301}"];
        yield 'stacked marks' => ["L\u{0301}\u{0301}\u{0301}\u{0301}\u{0301}"];
        yield 'combining grapheme joiner' => ["\u{034F}"];
        yield 'unassigned' => ["\u{2065}"];
        yield 'zero width non-joiner outside a word' => ["x\u{200C}"];
    }

    #[DataProvider('emojiAndScripts')]
    public function testEmojiAndOtherScriptsAreAccepted(string $pseudo): void
    {
        self::assertSame($pseudo, Pseudo::fromString($pseudo)->value);
    }

    /**
     * @return iterable<string, array{string}>
     */
    public static function emojiAndScripts(): iterable
    {
        yield 'family (ZWJ)' => ['Léo 👨‍👩‍👧'];
        yield 'skin tone' => ['👍🏽'];
        yield 'heart with VS16' => ['❤️'];
        yield 'keycap' => ['#️⃣'];
        yield 'country flag' => ['🇫🇷 Zoé'];
        yield 'subdivision flag (tags)' => ["\u{1F3F4}\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F} Léo"];
        yield 'zero width non-joiner in a Persian name' => ["می\u{200C}خواهم"];
        yield 'Vietnamese' => ['Nguyễn'];
    }

    public function testAnInvalidPseudoExplainsWhy(): void
    {
        $this->expectExceptionMessage('Le pseudo fait au plus 20 caractères.');
        Pseudo::fromString(str_repeat('é', 21));
    }

    public function testALevel(): void
    {
        self::assertSame('cm2', Level::fromString('cm2')->value);
        self::assertSame('terminale', Level::fromString('terminale')->value);
    }

    #[DataProvider('invalidLevels')]
    public function testAnInvalidLevel(string $level): void
    {
        $this->expectException(\InvalidArgumentException::class);
        Level::fromString($level);
    }

    /**
     * @return iterable<string, array{string}>
     */
    public static function invalidLevels(): iterable
    {
        yield 'empty' => [''];
        yield 'upper case' => ['CM2'];
        yield 'school name' => ['ecole-jules-ferry'];
        yield 'final line feed' => ["cm2\n"];
    }

    public function testAnAvatarComesFromTheGameList(): void
    {
        self::assertSame('🐼', Avatar::fromString('🐼')->value);

        $this->expectException(\InvalidArgumentException::class);
        Avatar::fromString('🍕');
    }
}
