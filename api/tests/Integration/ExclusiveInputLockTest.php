<?php

declare(strict_types=1);

namespace App\Tests\Integration;

use Doctrine\DBAL\DriverManager;
use Symfony\Component\Lock\LockFactory;
use Symfony\Component\Lock\Store\DoctrineDbalPostgreSqlStore;

/**
 * Les verrous des commandes ExclusiveInput sont des verrous consultatifs de PostgreSQL : un autre processus (une autre
 * connexion) attend la ressource.
 */
final class ExclusiveInputLockTest extends IntegrationTestCase
{
    public function testAnotherConnectionWaitsForTheResource(): void
    {
        $locks = self::getContainer()->get('app.lock.factory');
        self::assertInstanceOf(LockFactory::class, $locks);
        $otherConnection = DriverManager::getConnection($this->entityManager()->getConnection()->getParams());
        $elsewhere = new LockFactory(new DoctrineDbalPostgreSqlStore($otherConnection));

        $lock = $locks->createLock('unlock:test');
        self::assertTrue($lock->acquire(true));
        self::assertFalse($elsewhere->createLock('unlock:test')->acquire(false));
        self::assertTrue($elsewhere->createLock('unlock:other')->acquire(false));

        $lock->release();
        self::assertTrue($elsewhere->createLock('unlock:test')->acquire(false));
        $otherConnection->close();
    }
}
