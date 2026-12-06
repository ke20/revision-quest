<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261206180402 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Code de l\'enfant (child.pin_hash, child.pin_kind), appareils reliés aux enfants (device, device_child), codes de liaison (pairing_code) et cartes de connexion (login_card).';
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
        // colonnes ajoutées à une table existante : NULL permis
        $this->addSql('ALTER TABLE child ADD pin_hash VARCHAR(255) DEFAULT NULL');
        $this->addSql('ALTER TABLE child ADD pin_kind VARCHAR(10) DEFAULT NULL');

        $this->addSql(<<<'SQL'
            CREATE TABLE device (
                id UUID NOT NULL,
                last_sync_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT NULL,
                key_hash VARCHAR(64) NOT NULL,
                label VARCHAR(40) NOT NULL,
                shared BOOLEAN NOT NULL,
                created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                PRIMARY KEY (id)
            )
        SQL);
        $this->addSql('CREATE UNIQUE INDEX CONCURRENTLY UNIQ_92FB68E57BFB971 ON device (key_hash)');

        $this->addSql(<<<'SQL'
            CREATE TABLE device_child (
                failed_pin_attempts INT NOT NULL,
                unlocked_until TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT NULL,
                pin_required BOOLEAN NOT NULL,
                last_used_at TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL,
                created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                device_id UUID NOT NULL,
                child_id UUID NOT NULL,
                PRIMARY KEY (device_id, child_id)
            )
        SQL);
        $this->addSql('CREATE INDEX CONCURRENTLY IDX_E436B44E94A4C7D4 ON device_child (device_id)');
        $this->addSql('CREATE INDEX CONCURRENTLY IDX_E436B44EDD62C21B ON device_child (child_id)');

        $this->addSql(<<<'SQL'
            CREATE TABLE login_card (
                failed_pin_attempts INT NOT NULL,
                issued_at TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL,
                secret_hash VARCHAR(64) NOT NULL,
                code_hash VARCHAR(64) NOT NULL,
                created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                child_id UUID NOT NULL,
                PRIMARY KEY (child_id)
            )
        SQL);
        $this->addSql('CREATE UNIQUE INDEX CONCURRENTLY UNIQ_D0661396B390A88D ON login_card (secret_hash)');
        $this->addSql('CREATE UNIQUE INDEX CONCURRENTLY UNIQ_D0661396E7530879 ON login_card (code_hash)');

        $this->addSql(<<<'SQL'
            CREATE TABLE pairing_code (
                id UUID NOT NULL,
                expires_at TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL,
                code_hash VARCHAR(64) NOT NULL,
                created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                child_id UUID NOT NULL,
                PRIMARY KEY (id)
            )
        SQL);
        $this->addSql('CREATE UNIQUE INDEX CONCURRENTLY UNIQ_D0ACCEDEE7530879 ON pairing_code (code_hash)');
        $this->addSql('CREATE INDEX CONCURRENTLY IDX_D0ACCEDEDD62C21B ON pairing_code (child_id)');

        // tables neuves et vides : pas besoin de NOT VALID puis VALIDATE
        $this->addSql('ALTER TABLE device_child ADD CONSTRAINT FK_E436B44E94A4C7D4 FOREIGN KEY (device_id) REFERENCES device (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE device_child ADD CONSTRAINT FK_E436B44EDD62C21B FOREIGN KEY (child_id) REFERENCES child (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE login_card ADD CONSTRAINT FK_D0661396DD62C21B FOREIGN KEY (child_id) REFERENCES child (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE pairing_code ADD CONSTRAINT FK_D0ACCEDEDD62C21B FOREIGN KEY (child_id) REFERENCES child (id) ON DELETE CASCADE NOT DEFERRABLE');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP TABLE device_child');
        $this->addSql('DROP TABLE login_card');
        $this->addSql('DROP TABLE pairing_code');
        $this->addSql('DROP TABLE device');
        $this->addSql('ALTER TABLE child DROP pin_hash');
        $this->addSql('ALTER TABLE child DROP pin_kind');
    }
}
