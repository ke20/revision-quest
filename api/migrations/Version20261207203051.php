<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261207203051 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Événements envoyés par le jeu, erreurs et sessions (child_event), et historique du meilleur résultat par monde (world_progress).';
    }

    /**
     * CREATE INDEX CONCURRENTLY refuse de tourner dans une transaction.
     */
    public function isTransactional(): bool
    {
        return false;
    }

    public function up(Schema $schema): void
    {
        $this->addSql(<<<'SQL'
            CREATE TABLE child_event (
                id UUID NOT NULL,
                type VARCHAR(10) NOT NULL,
                occurred_at TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL,
                pack VARCHAR(153) NOT NULL,
                exercise UUID DEFAULT NULL,
                given VARCHAR(300) DEFAULT NULL,
                world VARCHAR(40) DEFAULT NULL,
                seconds INT DEFAULT NULL,
                created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                child_id UUID NOT NULL,
                PRIMARY KEY (id)
            )
        SQL);
        $this->addSql('CREATE INDEX CONCURRENTLY idx_child_event_child_type_occurred ON child_event (child_id, type, occurred_at)');
        $this->addSql('CREATE INDEX CONCURRENTLY IDX_68A8A834DD62C21B ON child_event (child_id)');

        $this->addSql(<<<'SQL'
            CREATE TABLE world_progress (
                stars INT NOT NULL,
                accuracy DOUBLE PRECISION NOT NULL,
                completed BOOLEAN NOT NULL,
                first_completed_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT NULL,
                pack VARCHAR(153) NOT NULL,
                world VARCHAR(40) NOT NULL,
                created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                child_id UUID NOT NULL,
                PRIMARY KEY (child_id, pack, world)
            )
        SQL);
        $this->addSql('CREATE INDEX CONCURRENTLY IDX_D7E1733FDD62C21B ON world_progress (child_id)');

        // tables neuves et vides : pas besoin de NOT VALID puis VALIDATE
        $this->addSql('ALTER TABLE child_event ADD CONSTRAINT FK_68A8A834DD62C21B FOREIGN KEY (child_id) REFERENCES child (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE world_progress ADD CONSTRAINT FK_D7E1733FDD62C21B FOREIGN KEY (child_id) REFERENCES child (id) ON DELETE CASCADE NOT DEFERRABLE');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP TABLE child_event');
        $this->addSql('DROP TABLE world_progress');
    }
}
