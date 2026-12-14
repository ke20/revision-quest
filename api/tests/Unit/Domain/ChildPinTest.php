<?php

declare(strict_types=1);

namespace App\Tests\Unit\Domain;

use App\Domain\Account\Adult;
use App\Domain\Account\Role;
use App\Domain\Family\Avatar;
use App\Domain\Family\Child;
use App\Domain\Family\ChildPin;
use App\Domain\Family\Exception\InvalidPinException;
use App\Domain\Family\Level;
use App\Domain\Family\PinKind;
use App\Domain\Family\Pseudo;
use App\Domain\Shared\Email;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

final class ChildPinTest extends TestCase
{
    public function testTheKindFollowsTheLevel(): void
    {
        self::assertSame(PinKind::Emoji2, PinKind::forLevel(Level::Cp));
        self::assertSame(PinKind::Emoji3, PinKind::forLevel(Level::Ce1));
        foreach ([Level::Ce2, Level::Cm1, Level::Cm2] as $level) {
            self::assertSame(PinKind::Digits, PinKind::forLevel($level));
        }
        foreach ([Level::Sixieme, Level::Quatrieme, Level::Terminale] as $level) {
            self::assertSame(PinKind::Mixed, PinKind::forLevel($level));
        }
    }

    /**
     * @return iterable<string, array{PinKind, string, string}>
     */
    public static function validPins(): iterable
    {
        yield '2 images' => [PinKind::Emoji2, '🐶🍎', '🐶🍎'];
        yield '3 images' => [PinKind::Emoji3, '🐶🍓🐶', '🐶🍓🐶'];
        yield 'images avec sélecteur de variante' => [PinKind::Emoji3, "⚽\u{FE0F}🏠🦋", '⚽🏠🦋'];
        yield '4 chiffres' => [PinKind::Digits, ' 2580 ', '2580'];
        yield '6 chiffres' => [PinKind::Digits, '135792', '135792'];
        yield 'chiffres en aller-retour' => [PinKind::Digits, '1212', '1212'];
        yield 'lettres et chiffres' => [PinKind::Mixed, 'Zelda42', 'zelda42'];
    }

    #[DataProvider('validPins')]
    public function testAValidPin(PinKind $kind, string $pin, string $normal): void
    {
        self::assertSame($normal, ChildPin::fromString($pin, $kind)->value);
    }

    /**
     * @return iterable<string, array{PinKind, string}>
     */
    public static function invalidPins(): iterable
    {
        yield '1 image au CP' => [PinKind::Emoji2, '🐶'];
        yield '3 images au CP' => [PinKind::Emoji2, '🐶🍎🚀'];
        yield '2 images au CE1' => [PinKind::Emoji3, '🐶🍎'];
        yield 'image hors liste' => [PinKind::Emoji3, '🐶🍎🍕'];
        yield 'séparateurs' => [PinKind::Emoji3, '🐶 🍎 🚀'];
        yield 'deux fois la même image' => [PinKind::Emoji2, '🐼🐼'];
        yield 'trois fois la même image' => [PinKind::Emoji3, '🐼🐼🐼'];
        yield 'chiffres pour images' => [PinKind::Emoji2, '25'];
        yield '3 chiffres' => [PinKind::Digits, '258'];
        yield '7 chiffres' => [PinKind::Digits, '2580147'];
        yield 'lettre' => [PinKind::Digits, '25a0'];
        yield 'même chiffre' => [PinKind::Digits, '0000'];
        yield 'suite' => [PinKind::Digits, '1234'];
        yield 'suite descendante' => [PinKind::Digits, '987654'];
        yield 'retour à la ligne' => [PinKind::Digits, "2580\n1"];
        yield 'que des lettres' => [PinKind::Mixed, 'zelda'];
        yield 'que des chiffres' => [PinKind::Mixed, '25801'];
        yield 'accent' => [PinKind::Mixed, 'élodie12'];
        yield 'trop court' => [PinKind::Mixed, 'a1'];
        yield 'trop long' => [PinKind::Mixed, str_repeat('a1', 11)];
        yield 'UTF-8 invalide' => [PinKind::Mixed, "ab\xC312"];
    }

    #[DataProvider('invalidPins')]
    public function testAnInvalidPin(PinKind $kind, string $pin): void
    {
        $this->expectException(InvalidPinException::class);
        ChildPin::fromString($pin, $kind);
    }

    public function testTheChildKeepsTheKindOfItsPin(): void
    {
        $leo = $this->child('Léo');
        self::assertFalse($leo->hasPin());
        self::assertSame(PinKind::Digits, $leo->pinKind());

        $leo->changePin('empreinte', PinKind::Digits);
        $leo->change(level: Level::Sixieme);

        self::assertTrue($leo->hasPin());
        self::assertSame('empreinte', $leo->pinHash());
        self::assertSame(PinKind::Digits, $leo->pinKind());
    }

    private function child(string $pseudo): Child
    {
        $parent = Adult::firstLogin(Email::fromString('parent@example.org'));
        $parent->acceptPrivacy();
        $parent->chooseRole(Role::Parent, false);

        return Child::create($parent, Pseudo::fromString($pseudo), Level::fromString('cm2'), Avatar::fromString('🦊'));
    }
}
