<?php

declare(strict_types=1);

namespace App\Tests\Integration;

use App\Application\Bus\CommandBus;
use App\Application\Bus\QueryBus;
use App\Domain\Account\Adult;
use App\Domain\Account\AdultId;
use App\Domain\Account\AdultRepository;
use App\Domain\Shared\Email;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Clock\Test\ClockSensitiveTrait;

/**
 * Un cas d'usage par les vrais bus (transaction), avec Doctrine et PostgreSQL. Chaque test est annulé à la fin
 * (dama/doctrine-test-bundle).
 */
abstract class IntegrationTestCase extends KernelTestCase
{
    use ClockSensitiveTrait;

    protected function commandBus(): CommandBus
    {
        return $this->service(CommandBus::class);
    }

    protected function queryBus(): QueryBus
    {
        return $this->service(QueryBus::class);
    }

    protected function entityManager(): EntityManagerInterface
    {
        return $this->service(EntityManagerInterface::class);
    }

    /**
     * Un adulte enregistré, qui a accepté la politique de confidentialité.
     */
    protected function adult(string $email): AdultId
    {
        $adult = Adult::firstLogin(Email::fromString($email));
        $adult->acceptPrivacy();
        $this->service(AdultRepository::class)->add($adult);
        $this->entityManager()->flush();

        return $adult->id();
    }

    /**
     * @template T of object
     *
     * @param class-string<T> $id
     *
     * @return T
     */
    protected function service(string $id): object
    {
        $service = self::getContainer()->get($id);
        self::assertInstanceOf($id, $service);

        return $service;
    }
}
