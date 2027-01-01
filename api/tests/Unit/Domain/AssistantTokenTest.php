<?php

declare(strict_types=1);

namespace App\Tests\Unit\Domain;

use App\Domain\Account\Adult;
use App\Domain\Account\AssistantToken;
use App\Domain\Account\AssistantTokenLabel;
use App\Domain\Shared\Email;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Clock\Test\ClockSensitiveTrait;

final class AssistantTokenTest extends TestCase
{
    use ClockSensitiveTrait;

    public function testATokenIsIssuedWithItsHashAndExpiresAfter90Days(): void
    {
        self::mockTime('2026-12-01 10:00:00');

        [$token, $secret] = AssistantToken::issue(Adult::firstLogin(Email::fromString('parent@example.org')), AssistantTokenLabel::fromString('Claude'));

        self::assertTrue(AssistantToken::looksLikeToken($secret));
        self::assertSame(hash('sha256', $secret), AssistantToken::hashOf($secret));
        self::assertEquals(new \DateTimeImmutable('2027-03-01 10:00:00'), $token->expiresAt());
        self::assertFalse($token->isExpired(new \DateTimeImmutable('2027-03-01 09:59:59')));
        self::assertTrue($token->isExpired(new \DateTimeImmutable('2027-03-01 10:00:00')));
        self::assertNull($token->lastUsedAt());
    }

    public function testItsUseIsRecordedAtMostOncePerHour(): void
    {
        self::mockTime('2026-12-01 10:00:00');
        [$token] = AssistantToken::issue(Adult::firstLogin(Email::fromString('parent@example.org')), AssistantTokenLabel::fromString('Claude'));

        self::assertTrue($token->recordUse());
        self::mockTime('2026-12-01 10:59:59');
        self::assertFalse($token->recordUse());
        self::assertEquals(new \DateTimeImmutable('2026-12-01 10:00:00'), $token->lastUsedAt());
        self::mockTime('2026-12-01 11:00:00');
        self::assertTrue($token->recordUse());
        self::assertEquals(new \DateTimeImmutable('2026-12-01 11:00:00'), $token->lastUsedAt());
    }

    /**
     * @return iterable<string, array{string, bool}>
     */
    public static function tokens(): iterable
    {
        yield 'valid' => ['rq_at_'.str_repeat('aZ09-_', 7).'x', true];
        yield 'too short' => ['rq_at_'.str_repeat('a', 42), false];
        yield 'too long' => ['rq_at_'.str_repeat('a', 44), false];
        yield 'other prefix' => ['rq_xx_'.str_repeat('a', 43), false];
        yield 'not base64url' => ['rq_at_'.str_repeat('a', 42).'+', false];
        yield 'trailing new line' => ['rq_at_'.str_repeat('a', 43)."\n", false];
    }

    #[DataProvider('tokens')]
    public function testTheShapeOfAToken(string $value, bool $expected): void
    {
        self::assertSame($expected, AssistantToken::looksLikeToken($value));
    }

    public function testTheLabelIsTrimmedAndLimited(): void
    {
        self::assertSame('Claude', AssistantTokenLabel::fromString('  Claude ')->value);
        self::assertSame(str_repeat('é', 60), AssistantTokenLabel::fromString(str_repeat('é', 60))->value);
        foreach (['' => 'Le nom est obligatoire.', '   ' => 'Le nom est obligatoire.', str_repeat('a', 61) => 'Le nom fait au plus 60 caractères.', "a\u{202E}b" => 'Le nom contient un caractère invisible.'] as $value => $message) {
            try {
                AssistantTokenLabel::fromString($value);
                self::fail('Label accepted: '.$value);
            } catch (\InvalidArgumentException $exception) {
                self::assertSame($message, $exception->getMessage());
            }
        }
    }
}
