<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261126082345 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Initialisation de la base : adultes (adult), enfants (child) et leurs parents (child_guardian).';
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
            CREATE TABLE adult (
                email VARCHAR(254) NOT NULL,
                last_login_at TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL,
                login_count INT NOT NULL,
                privacy_accepted_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT NULL,
                deletion_warned_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT NULL,
                id UUID NOT NULL,
                created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                PRIMARY KEY (id)
            )
        SQL);
        $this->addSql('CREATE UNIQUE INDEX CONCURRENTLY UNIQ_1A2EF281E7927C74 ON adult (email)');

        $this->addSql(<<<'SQL'
            CREATE TABLE child (
                id UUID NOT NULL,
                deletion_requested_by UUID DEFAULT NULL,
                deletion_requested_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT NULL,
                pseudo VARCHAR(20) NOT NULL,
                level VARCHAR(20) NOT NULL,
                avatar VARCHAR(16) NOT NULL,
                created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                PRIMARY KEY (id)
            )
        SQL);
        $this->addSql(<<<'SQL'
            CREATE TABLE child_guardian (
                created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                child_id UUID NOT NULL,
                adult_id UUID NOT NULL,
                PRIMARY KEY (child_id, adult_id)
            )
        SQL);
        $this->addSql('CREATE INDEX CONCURRENTLY IDX_EE4F1DF17CEA3A6D ON child_guardian (adult_id)');
        // tables neuves et vides : pas besoin de NOT VALID puis VALIDATE
        $this->addSql('ALTER TABLE child_guardian ADD CONSTRAINT FK_EE4F1DF1DD62C21B FOREIGN KEY (child_id) REFERENCES child (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE child_guardian ADD CONSTRAINT FK_EE4F1DF17CEA3A6D FOREIGN KEY (adult_id) REFERENCES adult (id) NOT DEFERRABLE');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP TABLE child_guardian');
        $this->addSql('DROP TABLE child');
        $this->addSql('DROP TABLE adult');
    }
}
