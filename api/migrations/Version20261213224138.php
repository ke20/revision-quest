<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261213224138 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Invitations d\'un autre parent à suivre un enfant (invitation) : adresse invitée, parent qui invite, échéance.';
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
            CREATE TABLE invitation (
                id UUID NOT NULL,
                expires_at TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL,
                email VARCHAR(254) NOT NULL,
                created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
                child_id UUID NOT NULL,
                invited_by_id UUID NOT NULL,
                PRIMARY KEY (id)
            )
        SQL);
        $this->addSql('CREATE INDEX CONCURRENTLY idx_invitation_email ON invitation (email)');
        $this->addSql('CREATE UNIQUE INDEX CONCURRENTLY uniq_invitation_child_email ON invitation (child_id, email)');
        $this->addSql('CREATE INDEX CONCURRENTLY IDX_F11D61A2DD62C21B ON invitation (child_id)');
        $this->addSql('CREATE INDEX CONCURRENTLY IDX_F11D61A2A7B4A7E3 ON invitation (invited_by_id)');
        // table neuve et vide : pas besoin de NOT VALID puis VALIDATE
        $this->addSql('ALTER TABLE invitation ADD CONSTRAINT FK_F11D61A2DD62C21B FOREIGN KEY (child_id) REFERENCES child (id) ON DELETE CASCADE NOT DEFERRABLE');
        $this->addSql('ALTER TABLE invitation ADD CONSTRAINT FK_F11D61A2A7B4A7E3 FOREIGN KEY (invited_by_id) REFERENCES adult (id) ON DELETE CASCADE NOT DEFERRABLE');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP TABLE invitation');
    }
}
