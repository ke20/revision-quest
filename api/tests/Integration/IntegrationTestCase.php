<?php

declare(strict_types=1);

namespace App\Tests\Integration;

use App\Application\Bus\CommandBus;
use App\Application\Bus\CommandInput;
use App\Application\Bus\Output;
use App\Application\Bus\QueryBus;
use App\Domain\Account\Adult;
use App\Domain\Account\AdultId;
use App\Domain\Account\AdultRepository;
use App\Domain\Account\Role;
use App\Domain\Shared\Email;
use App\Tests\MessageWorker;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Clock\Test\ClockSensitiveTrait;
use Symfony\Component\DependencyInjection\ContainerInterface;

/**
 * Un cas d'usage par les vrais bus (transaction), avec Doctrine et PostgreSQL. Chaque test est annulé à la fin
 * (dama/doctrine-test-bundle).
 */
abstract class IntegrationTestCase extends KernelTestCase
{
    use ClockSensitiveTrait;

    /**
     * Le bus de commandes, suivi du worker : les événements publiés par la commande sont traités tout de suite.
     */
    protected function commandBus(): CommandBus
    {
        $bus = $this->service(CommandBus::class);
        $container = self::getContainer();

        return new readonly class($bus, $container) implements CommandBus {
            public function __construct(
                private CommandBus $bus,
                private ContainerInterface $container,
            ) {
            }

            public function dispatch(CommandInput $input): Output
            {
                try {
                    return $this->bus->dispatch($input);
                } finally {
                    MessageWorker::run($this->container);
                }
            }
        };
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
     * Un adulte enregistré, qui a accepté la politique de confidentialité et choisi son rôle (parent par défaut).
     */
    protected function adult(string $email, Role $role = Role::Parent): AdultId
    {
        $adult = Adult::firstLogin(Email::fromString($email));
        $adult->acceptPrivacy();
        $adult->chooseRole($role, false);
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
