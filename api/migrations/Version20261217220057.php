<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261217220057 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Connexions gardées 30 jours sur un appareil (« Rester connecté ») : empreintes de la série et du jeton du cookie rq_remember, supprimées avec le compte.';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE persistent_login (id UUID NOT NULL, previous_token_hash VARCHAR(64) DEFAULT NULL, last_used_at TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL, series_hash VARCHAR(64) NOT NULL, token_hash VARCHAR(64) NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, updated_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, adult_id UUID NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_3982277A34FFE37A ON persistent_login (series_hash)');
        $this->addSql('CREATE INDEX IDX_3982277A7CEA3A6D ON persistent_login (adult_id)');
        $this->addSql('ALTER TABLE persistent_login ADD CONSTRAINT FK_3982277A7CEA3A6D FOREIGN KEY (adult_id) REFERENCES adult (id) ON DELETE CASCADE NOT DEFERRABLE');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE persistent_login DROP CONSTRAINT FK_3982277A7CEA3A6D');
        $this->addSql('DROP TABLE persistent_login');
    }
}
