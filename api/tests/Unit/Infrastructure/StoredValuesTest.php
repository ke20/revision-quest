<?php

declare(strict_types=1);

namespace App\Tests\Unit\Infrastructure;

use App\Infrastructure\Doctrine\Type\AvatarType;
use App\Infrastructure\Doctrine\Type\EmailType;
use App\Infrastructure\Doctrine\Type\PseudoType;
use Doctrine\DBAL\Platforms\PostgreSQLPlatform;
use PHPUnit\Framework\TestCase;

/**
 * Une valeur enregistrée que le code refuse aujourd'hui (règle resserrée, retour arrière) se relit quand même.
 */
final class StoredValuesTest extends TestCase
{
    public function testAValueRefusedTodayIsStillRead(): void
    {
        $platform = new PostgreSQLPlatform();

        self::assertSame('🐧', new AvatarType()->convertToPHPValue('🐧', $platform)?->value);
        self::assertSame("Lé\u{200B}o", new PseudoType()->convertToPHPValue("Lé\u{200B}o", $platform)?->value);
        self::assertSame('ancien format', new EmailType()->convertToPHPValue('ancien format', $platform)?->value);
    }
}
