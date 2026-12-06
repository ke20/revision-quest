<?php

declare(strict_types=1);

namespace App\Tests\Unit\Domain;

use App\Domain\Device\DeviceKey;
use App\Domain\Device\DeviceLabel;
use App\Domain\Device\LoginCard;
use App\Domain\Device\PairingCode;
use App\Domain\Device\Secret;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Clock\Test\ClockSensitiveTrait;

/**
 * Les valeurs d'un appareil : secrets tirés au hasard, clé, nom.
 */
final class DeviceValuesTest extends TestCase
{
    use ClockSensitiveTrait;

    public function testTheDefaultLabelGivesThePairingDate(): void
    {
        self::assertSame('Appareil du 06/12/2026', DeviceLabel::byDefault(new \DateTimeImmutable('2026-12-06 18:00:00'))->value);
    }

    #[DataProvider('invalidLabels')]
    public function testAnInvalidLabel(string $label): void
    {
        $this->expectException(\InvalidArgumentException::class);
        DeviceLabel::fromString($label);
    }

    /**
     * @return iterable<string, array{string}>
     */
    public static function invalidLabels(): iterable
    {
        yield 'vide' => ['  '];
        yield 'trop long' => [str_repeat('é', 41)];
        yield 'retour à la ligne' => ["Tablette\nde Léo"];
        yield 'sens d\'écriture forcé' => ["Tab\u{202E}lette"];
        yield 'UTF-8 invalide' => ["Tab\xC3lette"];
    }

    public function testSecretsFollowTheContract(): void
    {
        for ($i = 0; $i < 50; ++$i) {
            self::assertMatchesRegularExpression('/^[A-HJ-NP-Z2-9]{8}$/', Secret::code(PairingCode::LENGTH));
            self::assertMatchesRegularExpression('/^[A-HJ-NP-Z2-9]{8}$/', Secret::code(LoginCard::CODE_LENGTH));
            self::assertMatchesRegularExpression('/^[A-Za-z0-9_-]{43}$/', Secret::token());
        }
        self::assertSame(32, \strlen(Secret::CODE_ALPHABET));
        self::assertSame(32, \count(array_unique(str_split(Secret::CODE_ALPHABET))));
        self::assertNotSame(Secret::token(), Secret::token());
        self::assertSame('K7MP4QXR', Secret::normalizeCode('k7mp-4qxr'));
        self::assertSame('K7MP4QXR', Secret::normalizeCode('K7MP 4QXR'));
        self::assertSame('K7MP4QXR', Secret::normalizeCard('k7mp-4qxr'));
        $secret = Secret::token();
        self::assertSame($secret, Secret::normalizeCard($secret));

        $used = ['AAAAAAAA' => true];
        self::assertSame(8, \strlen(Secret::unusedCode(8, static fn (string $code): bool => isset($used[$code]))));
        try {
            Secret::unusedCode(8, static fn (string $code): bool => true);
            self::fail('Every code is used.');
        } catch (\RuntimeException) {
            $this->addToAssertionCount(1);
        }
    }

    public function testADeviceKeyHasItsFormat(): void
    {
        $key = DeviceKey::generate();
        self::assertSame($key->value, DeviceKey::fromString($key->value)->value);

        foreach (['', 'trop-court', $key->value."\n", str_repeat('é', 43), $key->value.'A'] as $invalid) {
            try {
                DeviceKey::fromString($invalid);
                self::fail(\sprintf('"%s" is not a device key.', $invalid));
            } catch (\InvalidArgumentException) {
                $this->addToAssertionCount(1);
            }
        }
    }
}
