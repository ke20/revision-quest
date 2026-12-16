<?php

declare(strict_types=1);

namespace App\Tests\Integration\Maintenance;

use App\Infrastructure\Scheduler\MaintenanceSchedule;
use Symfony\Bundle\FrameworkBundle\Console\Application;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Console\Messenger\RunCommandMessage;
use Symfony\Component\Scheduler\Generator\MessageContext;
use Symfony\Component\Scheduler\RecurringMessage;

/**
 * Chaque tâche de nuit est une commande console qui existe.
 */
final class MaintenanceScheduleTest extends KernelTestCase
{
    public function testEveryTaskIsAConsoleCommand(): void
    {
        $application = new Application(self::bootKernel());
        $schedule = self::getContainer()->get(MaintenanceSchedule::class);
        self::assertInstanceOf(MaintenanceSchedule::class, $schedule);

        $commands = array_map(static function (RecurringMessage $task): string {
            $message = iterator_to_array($task->getMessages(new MessageContext('', '', $task->getTrigger(), new \DateTimeImmutable())))[0] ?? null;
            self::assertInstanceOf(RunCommandMessage::class, $message);

            return $message->input;
        }, $schedule->getSchedule()->getRecurringMessages());

        self::assertSame(array_values(MaintenanceSchedule::TASKS), $commands);
        foreach ($commands as $command) {
            self::assertTrue($application->has($command), $command);
        }
    }
}
