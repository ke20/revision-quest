<?php

declare(strict_types=1);

namespace App\Infrastructure\Messenger;

use App\Application\Port\FailedMessageStore;
use Doctrine\DBAL\Connection;

/**
 * Le transport `failed` (messenger.yaml) : les lignes de messenger_messages de la file `failed`, datées en UTC.
 */
final readonly class DoctrineFailedMessageStore implements FailedMessageStore
{
    public function __construct(
        private Connection $connection,
    ) {
    }

    public function removeOlderThan(\DateTimeImmutable $date): int
    {
        return (int) $this->connection->executeStatement(
            "DELETE FROM messenger_messages WHERE queue_name = 'failed' AND created_at < :date",
            ['date' => $date->setTimezone(new \DateTimeZone('UTC'))->format('Y-m-d H:i:s')],
        );
    }
}
