<?php

declare(strict_types=1);

namespace App\Tests\Integration\Account;

use App\Application\Command\Account\RecordLogin\RecordLoginInput;
use App\Domain\Account\Adult;
use App\Domain\Account\AdultRepository;
use App\Domain\Shared\Email;
use App\Tests\Integration\IntegrationTestCase;

final class RecordLoginTest extends IntegrationTestCase
{
    public function testTheFirstLoginCreatesTheAccount(): void
    {
        $output = $this->commandBus()->dispatch(new RecordLoginInput(Email::fromString('parent@example.org')));

        self::assertTrue($output->created);
        $adult = $this->reload('parent@example.org');
        self::assertTrue($adult->id()->equals($output->adultId));
        self::assertSame(1, $adult->loginCount());
    }

    public function testALaterLoginIsCountedOnTheSameAccount(): void
    {
        $first = $this->commandBus()->dispatch(new RecordLoginInput(Email::fromString('parent@example.org')));

        $second = $this->commandBus()->dispatch(new RecordLoginInput(Email::fromString(' PARENT@example.org')));

        self::assertFalse($second->created);
        self::assertTrue($second->adultId->equals($first->adultId));
        self::assertSame(2, $this->reload('parent@example.org')->loginCount());
    }

    /**
     * Relit le compte en base, pas dans la mémoire de Doctrine.
     */
    private function reload(string $email): Adult
    {
        $this->entityManager()->clear();

        return $this->service(AdultRepository::class)->findByEmail(Email::fromString($email)) ?? self::fail('No account for '.$email);
    }
}
