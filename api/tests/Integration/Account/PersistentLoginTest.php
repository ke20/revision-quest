<?php

declare(strict_types=1);

namespace App\Tests\Integration\Account;

use App\Application\Command\Account\EndPersistentLogin\EndPersistentLoginInput;
use App\Application\Command\Account\RecordLogin\RecordLoginInput;
use App\Application\Command\Account\RenewPersistentLogin\RenewPersistentLoginInput;
use App\Application\Command\Account\StartPersistentLogin\StartPersistentLoginInput;
use App\Application\Query\Account\FindPersistentLogin\FindPersistentLoginInput;
use App\Domain\Account\Adult;
use App\Domain\Account\AdultRepository;
use App\Domain\Account\Exception\PersistentLoginNotFoundException;
use App\Domain\Shared\Email;
use App\Infrastructure\Security\PersistentLoginTokens;
use App\Tests\Integration\IntegrationTestCase;
use Doctrine\DBAL\DriverManager;
use Symfony\Component\Clock\Test\ClockSensitiveTrait;
use Symfony\Component\Lock\LockFactory;
use Symfony\Component\Lock\Store\DoctrineDbalPostgreSqlStore;

final class PersistentLoginTest extends IntegrationTestCase
{
    use ClockSensitiveTrait;

    public function testAStartedLoginIsFoundByItsSeriesAndKeepsOnlyHashes(): void
    {
        $this->start('series-1', 'token-1');

        $found = $this->queryBus()->ask(new FindPersistentLoginInput('series-1', 'token-1'));

        self::assertSame('parent@example.org', $found->email);
        self::assertTrue($found->tokenAccepted);
        self::assertNotSame('token-1', $found->tokenHash);
        self::assertFalse($this->queryBus()->ask(new FindPersistentLoginInput('series-1', 'token-2'))->tokenAccepted);
        $stored = $this->entityManager()->getConnection()->fetchAssociative('SELECT series_hash, token_hash FROM persistent_login');
        self::assertIsArray($stored);
        self::assertNotContains('series-1', $stored);
        self::assertNotContains('token-1', $stored);
    }

    public function testARenewalIsAVisitButNotALogin(): void
    {
        self::mockTime('2026-12-01 10:00:00');
        $this->start('series-1', 'token-1');

        self::mockTime('2026-12-20 18:00:00');
        $this->commandBus()->dispatch(new RenewPersistentLoginInput('series-1', 'token-2'));

        $this->entityManager()->clear();
        $found = $this->queryBus()->ask(new FindPersistentLoginInput('series-1', 'token-2'));
        self::assertTrue($found->tokenAccepted);
        self::assertEquals(new \DateTimeImmutable('2026-12-20 18:00:00'), $found->lastUsedAt);
        $adult = $this->service(AdultRepository::class)->findByEmail(Email::fromString('parent@example.org'));
        self::assertInstanceOf(Adult::class, $adult);
        self::assertEquals(new \DateTimeImmutable('2026-12-20 18:00:00'), $adult->lastLoginAt());
        self::assertSame(1, $adult->loginCount());
    }

    public function testAnEndedLoginIsGone(): void
    {
        $this->start('series-1', 'token-1');

        $this->commandBus()->dispatch(new EndPersistentLoginInput('series-1'));
        $this->commandBus()->dispatch(new EndPersistentLoginInput('series-1'));

        $this->expectException(PersistentLoginNotFoundException::class);
        $this->queryBus()->ask(new FindPersistentLoginInput('series-1'));
    }

    public function testAReconnectionKeepsItsSeriesLockedUntilTheEndOfTheRequest(): void
    {
        $this->start('series-1', 'token-1');
        $tokens = $this->service(PersistentLoginTokens::class);
        // une autre requête : sa propre connexion à PostgreSQL
        $other = new LockFactory(new DoctrineDbalPostgreSqlStore(DriverManager::getConnection($this->entityManager()->getConnection()->getParams())));
        $lock = $other->createLock('persistent-login-reauth:'.hash('sha256', 'series-1'));

        $tokens->loadTokenBySeries('series-1');
        self::assertFalse($lock->acquire());

        $tokens->reset();
        self::assertTrue($lock->acquire());
        $lock->release();
    }

    public function testRenewingAnUnknownSeriesFails(): void
    {
        $this->expectException(PersistentLoginNotFoundException::class);
        $this->commandBus()->dispatch(new RenewPersistentLoginInput('unknown', 'token'));
    }

    private function start(string $series, string $token): void
    {
        $this->commandBus()->dispatch(new RecordLoginInput(Email::fromString('parent@example.org')));
        $this->commandBus()->dispatch(new StartPersistentLoginInput(Email::fromString('parent@example.org'), $series, $token));
    }
}
