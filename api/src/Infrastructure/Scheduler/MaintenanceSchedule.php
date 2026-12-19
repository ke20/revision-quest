<?php

declare(strict_types=1);

namespace App\Infrastructure\Scheduler;

use Symfony\Component\Console\Messenger\RunCommandMessage;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Lock\LockFactory;
use Symfony\Component\Scheduler\Attribute\AsSchedule;
use Symfony\Component\Scheduler\RecurringMessage;
use Symfony\Component\Scheduler\Schedule;
use Symfony\Component\Scheduler\ScheduleProviderInterface;
use Symfony\Contracts\Cache\CacheInterface;

/**
 * Les tâches de nuit (heure de Paris), lancées par le worker (messenger:consume scheduler_default) : chacune est une
 * commande console, qui se lance aussi à la main. Un verrou empêche deux workers de lancer la même tâche ; une tâche
 * manquée (worker arrêté) part une fois au redémarrage.
 */
#[AsSchedule]
final readonly class MaintenanceSchedule implements ScheduleProviderInterface
{
    public const array TASKS = [
        '02:45' => 'app:accounts:delete-inactive',
        '03:00' => 'app:children:delete-expired',
        '03:15' => 'app:purge-expired',
        // entrées échues des caches (limites de débit, liens déjà utilisés, état des tâches : PostgreSQL ; fichiers)
        '03:30' => 'cache:pool:prune',
    ];

    public function __construct(
        #[Autowire(service: 'scheduler.cache')]
        private CacheInterface $cache,
        #[Autowire(service: 'app.lock.factory')]
        private LockFactory $locks,
    ) {
    }

    public function getSchedule(): Schedule
    {
        $schedule = new Schedule()
            ->stateful($this->cache)
            ->processOnlyLastMissedRun(true)
            ->lock($this->locks->createLock('maintenance-schedule'));
        foreach (self::TASKS as $time => $command) {
            $schedule->add(RecurringMessage::every('1 day', new RunCommandMessage($command), new \DateTimeImmutable($time, new \DateTimeZone('Europe/Paris'))));
        }

        return $schedule;
    }
}
